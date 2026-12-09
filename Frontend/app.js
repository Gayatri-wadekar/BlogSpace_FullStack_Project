
const STORAGE_POSTS = "blogspace_posts";
const STORAGE_USERS = "blogspace_users";
const STORAGE_CURRENT = "blogspace_current";
const STORAGE_EDIT_ID = "blogspace_edit_id";

const API = "http://localhost:5000/api";


// DEMO POSTS
const seedPosts = [
    {
        id: "seed1",
        title: "The beauty of starting small",
        excerpt: "Big changes often begin with one tiny, consistent step.",
        category: "Ideas",
        content: "Big changes often begin with one tiny, consistent step.",
        author: "BlogSpace Team",
        createdAt: "2026-11-22"
    },
    {
        id: "seed2",
        title: "Learning to build for the web",
        excerpt: "Every developer once started with a blank screen.",
        category: "Technology",
        content: "HTML gives a page structure, CSS gives it style, and JavaScript brings it to life.",
        author: "BlogSpace Team",
        createdAt: "2026-11-21"
    },
    {
        id: "seed3",
        title: "Make room for your own voice",
        excerpt: "Your perspective is valuable. Share your ideas.",
        category: "Personal",
        content: "Write clearly, stay curious, and share something that might help another person.",
        author: "BlogSpace Team",
        createdAt: "2026-11-20"
    }
];


// LOCAL STORAGE FUNCTIONS
function getPosts() {
    let posts = JSON.parse(
        localStorage.getItem(STORAGE_POSTS) || "null"
    );

    if (!posts) {
        posts = seedPosts;

        localStorage.setItem(
            STORAGE_POSTS,
            JSON.stringify(posts)
        );
    }

    return posts;
}


function savePosts(posts) {
    localStorage.setItem(
        STORAGE_POSTS,
        JSON.stringify(posts)
    );
}


function currentUser() {
    return JSON.parse(
        localStorage.getItem(STORAGE_CURRENT) || "null"
    );
}


// SAFE HTML
function safe(value = "") {
    return String(value).replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );
}


// DATE FORMAT
function dateLabel(date) {
    if (!date) return "";

    return new Date(date).toLocaleDateString(
        undefined,
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );
}


// HOME PAGE - FETCH BLOGS FROM MYSQL
async function initHome() {
    const container = document.getElementById("postsGrid");
    const searchInput = document.getElementById("searchBlog");
    const categoryFilter = document.getElementById("categoryFilter");

    if (!container) return;

    try {
        const response = await fetch(`${API}/posts`);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to fetch blogs");
        }

        const posts = result.posts || [];

        function renderPosts() {
            const searchText = searchInput
                ? searchInput.value.trim().toLowerCase()
                : "";

            const selectedCategory = categoryFilter
                ? categoryFilter.value
                : "";

            const filteredPosts = posts.filter(post => {
                const matchesSearch = (post.title || "")
                    .toLowerCase()
                    .includes(searchText);

                const matchesCategory =
                    !selectedCategory ||
                    (post.category || "").toLowerCase() ===
                        selectedCategory.toLowerCase();

                return matchesSearch && matchesCategory;
            });

            if (filteredPosts.length) {
                container.innerHTML = filteredPosts.map(post => `
                    <a href="blog-details.html?id=${post.id}" class="post-card">

                        <span class="post-category">
                            ${safe(post.category || "")}
                        </span>

                        <h3>${safe(post.title)}</h3>

                        <p>${safe(post.excerpt || "")}</p>

                        <div class="post-meta">
                            By ${safe(post.author || "BlogSpace writer")}
                            ${dateLabel(post.updated_at || post.created_at)}
                        </div>

                    </a>
                `).join("");
            } else if (posts.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <h3>No stories yet</h3>
                        <p>Be the first to share an idea with the community.</p>
                        <a class="btn btn-primary" href="create.html">
                            Write a post
                        </a>
                    </div>
                `;
            } else {
                container.innerHTML = `
                    <div class="empty-state">
                        <h3>No blogs found</h3>
                        <p>Try a different search term or category.</p>
                    </div>
                `;
            }
        }

        // Display blogs initially
        renderPosts();

        // Update results when the user searches or changes category
        if (searchInput) {
            searchInput.addEventListener("input", renderPosts);
        }

        if (categoryFilter) {
            categoryFilter.addEventListener("change", renderPosts);
        }

    } catch (error) {
        console.error("Home Page Error:", error);

        container.innerHTML = `
            <div class="empty-state">
                <h3>Unable to load blogs</h3>
                <p>Please check your backend server and try again.</p>
            </div>
        `;
    }
}
// REGISTRATION AND LOGIN
function initAuth() {

    // REGISTRATION
    const reg = document.getElementById("registerForm");

    if (reg) {

        reg.addEventListener("submit", async (e) => {

            e.preventDefault();

            const formData = new FormData(reg);

            const name = formData.get("name").trim();

            const email = formData.get("email")
                .trim()
                .toLowerCase();

            const password = formData.get("password");

            const msg = reg.querySelector(".form-message");

            try {

                const response = await fetch(
                    `${API}/users/register`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            name,
                            email,
                            password
                        })
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    msg.textContent = result.message;
                    return;
                }

                localStorage.setItem(
                    STORAGE_CURRENT,
                    JSON.stringify(result.user)
                );

                msg.textContent = "Registration successful!";

                setTimeout(() => {
                    location.href = "dashboard.html";
                }, 800);

            } catch (error) {

                console.error("Registration Error:", error);

                msg.textContent = "Unable to connect to server.";
            }
        });
    }


    // LOGIN
    const login = document.getElementById("loginForm");

    if (login) {

        login.addEventListener("submit", async (e) => {

            e.preventDefault();

            const formData = new FormData(login);

            const email = formData.get("email")
                .trim()
                .toLowerCase();

            const password = formData.get("password");

            const msg = login.querySelector(".form-message");

            try {

                const response = await fetch(
                    `${API}/users/login`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            email,
                            password
                        })
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    msg.textContent = result.message;
                    return;
                }

                localStorage.setItem(
                    STORAGE_CURRENT,
                    JSON.stringify(result.user)
                );

                msg.textContent = "Login successful!";

                setTimeout(() => {
                    location.href = "dashboard.html";
                }, 800);

            } catch (error) {

                console.error("Login Error:", error);

                msg.textContent = "Unable to connect to server.";
            }
        });
    }
}


// DASHBOARD - FETCH BLOGS FROM MYSQL
async function initDashboard() {

    const user = currentUser();

    const postCount = document.getElementById("postCount");
    const wordCount = document.getElementById("wordCount");
    const userName = document.getElementById("userName");
    const accountLink = document.getElementById("accountLink");
    const box = document.getElementById("dashboardPosts");

    if (!box) return;


    // Display User Name
    if (userName) {
        userName.textContent = user
            ? user.name.split(" ")[0]
            : "Guest";
    }


    // LOGOUT
    if (user && accountLink) {

        accountLink.textContent = "Log out";
        accountLink.href = "#";

        accountLink.addEventListener("click", (e) => {

            e.preventDefault();

            localStorage.removeItem(STORAGE_CURRENT);

            location.href = "index.html";
        });
    }


    try {

        // Fetch Blogs
        const response = await fetch(
            `${API}/posts`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Failed to fetch blogs"
            );
        }

        const posts = result.posts || [];


        // Filter Logged-in User Blogs
        const mine = user
            ? posts.filter(
                post =>
                    String(post.user_id) === String(user.id)
            )
            : [];


        // POST COUNT
        if (postCount) {
            postCount.textContent = mine.length;
        }


        // WORD COUNT
        if (wordCount) {

            wordCount.textContent = mine
                .reduce((total, post) => {

                    return total +
                        (post.content.trim().match(/\S+/g) || []).length;

                }, 0)
                .toLocaleString();
        }


        // EMPTY DASHBOARD
        if (mine.length === 0) {

            box.innerHTML = `
                <div class="empty-state">

                    <h3>Your writing journey starts here</h3>

                    <p>
                        Publish your first story to see it in your dashboard.
                    </p>

                    <a class="btn btn-primary" href="create.html">
                        Create a post
                    </a>

                </div>
            `;

            return;
        }


        // DISPLAY BLOGS WITH EDIT AND DELETE
        box.innerHTML = mine.map(post => `
            <article class="dashboard-row">

                <div>

                    <h3>${safe(post.title)}</h3>

                    <p>
                        ${safe(post.category)}
                        ${dateLabel(post.updated_at || post.created_at)}
                        · ${(post.content.match(/\S+/g) || []).length}
                        words
                    </p>

                </div>

                <div class="dashboard-actions">

                    <button
                        type="button"
                        class="btn btn-primary"
                        data-edit-id="${post.id}">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-delete-id="${post.id}">
                        Delete
                    </button>

                </div>

            </article>
        `).join("");


        // EDIT BUTTON
        box.querySelectorAll("[data-edit-id]").forEach(button => {

            button.addEventListener("click", () => {

                const id = button.dataset.editId;

                localStorage.setItem(
                    STORAGE_EDIT_ID,
                    id
                );

                location.href = "create.html";
            });
        });


        // DELETE BUTTON
        box.querySelectorAll("[data-delete-id]").forEach(button => {

            button.addEventListener("click", async () => {

                const id = button.dataset.deleteId;

                const confirmed = confirm(
                    "Are you sure you want to delete this blog?"
                );

                if (!confirmed) return;

                try {

                    const response = await fetch(
                        `${API}/posts/delete/${id}`,
                        {
                            method: "DELETE",

                            headers: {
                                "Content-Type": "application/json"
                            },

                            body: JSON.stringify({
                                user_id: user.id
                            })
                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {
                        alert(result.message);
                        return;
                    }

                    alert("Blog deleted successfully!");

                    // Refresh Dashboard
                    initDashboard();

                } catch (error) {

                    console.error("Delete Blog Error:", error);

                    alert("Unable to connect to server.");
                }
            });
        });

    } catch (error) {

        console.error("Dashboard Error:", error);

        box.innerHTML = `
            <div class="empty-state">

                <h3>Unable to load your blogs</h3>

                <p>
                    Please check your backend server and try again.
                </p>

            </div>
        `;
    }
}


// CREATE, EDIT AND UPDATE BLOG
async function initEditor() {

    const form = document.getElementById("postForm");

    if (!form) return;

    const user = currentUser();

    const editId = localStorage.getItem(STORAGE_EDIT_ID);

    const heading = document.getElementById("editorHeading");

    const titleInput = document.getElementById("postTitle");

    const excerptInput = document.getElementById("postExcerpt");

    const categoryInput = document.getElementById("postCategory");

    const contentInput = document.getElementById("postContent");

    const preview = document.getElementById("wordPreview");

    const message = form.querySelector(".form-message");


    // LOAD EXISTING BLOG FOR EDITING
    if (editId) {

        try {

            const response = await fetch(
                `${API}/posts`
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            const existing = (result.posts || []).find(
                post =>
                    String(post.id) === String(editId)
            );

            if (
                !existing ||
                !user ||
                String(existing.user_id) !== String(user.id)
            ) {

                message.textContent =
                    "Blog not found or you are not authorized to edit it.";

                localStorage.removeItem(STORAGE_EDIT_ID);

                return;
            }


            heading.textContent = "Edit your story";

            titleInput.value = existing.title;

            excerptInput.value = existing.excerpt || "";

            categoryInput.value = existing.category || "";

            contentInput.value = existing.content;

        } catch (error) {

            console.error("Load Blog Error:", error);

            message.textContent =
                "Unable to load blog details.";

            return;
        }
    }


    // WORD COUNTER
    function words() {

        preview.textContent =
            (contentInput.value.trim().match(/\S+/g) || []).length +
            " words";
    }

    contentInput.addEventListener("input", words);

    words();


    // CREATE OR UPDATE BLOG
    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        if (!user) {

            message.textContent =
                "Create an account or log in before publishing.";

            setTimeout(() => {
                location.href = "register.html";
            }, 900);

            return;
        }


        const title = titleInput.value.trim();

        const excerpt = excerptInput.value.trim();

        const category = categoryInput.value;

        const body = contentInput.value.trim();


        if (!title || !body) {

            message.textContent =
                "Please enter a title and content.";

            return;
        }


        if (body.split(/\s+/).length < 4) {

            message.textContent =
                "Please add a little more to your story.";

            return;
        }


        try {

            // CREATE OR UPDATE API
            const url = editId
                ? `${API}/posts/update/${editId}`
                : `${API}/posts/create`;

            const method = editId ? "PUT" : "POST";


            const response = await fetch(
                url,
                {
                    method: method,

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        user_id: user.id,
                        title: title,
                        excerpt: excerpt,
                        category: category,
                        content: body
                    })
                }
            );


            const result = await response.json();

            if (!response.ok) {

                message.textContent =
                    result.message || "Something went wrong.";

                return;
            }


            message.textContent = editId
                ? "Blog updated successfully!"
                : "Blog created successfully!";


            // CLEAR EDIT ID
            localStorage.removeItem(STORAGE_EDIT_ID);


            // REDIRECT TO DASHBOARD
            setTimeout(() => {
                location.href = "dashboard.html";
            }, 800);


        } catch (error) {

            console.error("Save Blog Error:", error);

            message.textContent =
                "Unable to connect to server.";
        }
    });
}


// MOBILE MENU
document
    .querySelectorAll(".menu-toggle")
    .forEach(button => {

        button.addEventListener("click", () => {

            button
                .closest(".navbar")
                .classList.toggle("menu-open");

        });
    });


// INITIALIZE FUNCTIONS
initHome();

initAuth();

if (document.getElementById("dashboardPosts")) {
    initDashboard();
}

initEditor();
