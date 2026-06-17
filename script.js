function createPost()
{
    let input = document.getElementById("postInput");

    if(input.value.trim() === "")
    {
        alert("Please write something!");
        return;
    }

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <h3>👤 User</h3>
        <p>${input.value}</p>

        <div class="actions">
            <button class="like-btn" onclick="likePost(this)">
                ❤️ Like <span>0</span>
            </button>

            <button class="delete-btn" onclick="deletePost(this)">
                🗑 Delete
            </button>
        </div>
    `;

    document.getElementById("posts").prepend(post);

    input.value = "";
}

function likePost(btn)
{
    let count = btn.querySelector("span");
    count.innerText = parseInt(count.innerText) + 1;
}

function deletePost(btn)
{
    btn.closest(".post").remove();
}