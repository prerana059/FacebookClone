import { useEffect, useState } from "react";

const API = "https://jsonplaceholder.typicode.com/posts";

const leftMenu = [
  "Friends",
  "Memories",
  "Saved",
  "Groups",
  "Video",
  "Marketplace",
];

const contacts = [
  "Emma Watson",
  "John Carter",
  "Sophia Miller",
  "Noah Wilson",
  "Olivia Davis",
];

function App() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [newPost, setNewPost] = useState("");

  const updatePost = async (id, updatedTitle, updatedBody) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      id,
      title: updatedTitle,
      body: updatedBody,
      userId: 1,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  // update UI manually
  setPosts((prev) =>
    prev.map((post) =>
      post.id === id
        ? {
            ...post,
            title: data.title,
            body: data.body,
          }
        : post
    )
  );
};

  const deletePost = async (id) => {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE",
      });

    // update UI manually (VERY IMPORTANT)
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

    useEffect(() => {
      if (!searchTerm.trim()) {
        setFilteredUsers([]);
      return;
    }

  const users = [...new Set(posts.map((p) => p.userId))];

  const results = users.filter((user) =>
    `User ${user}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  setFilteredUsers(results);
}, [searchTerm, posts]);

const createPost = async () => {
  if (!newPost.trim()) return;

  const res = await fetch(API, {
    method: "POST",
    body: JSON.stringify({
      title: newPost,
      body: newPost,
      userId: 1,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  const newFeedPost = {
    ...data,
    image: posts[Math.floor(Math.random() * posts.length)]?.image,
    avatar: posts[0]?.avatar,
  };

  setPosts([newFeedPost, ...posts]);
  setNewPost("");
};

  useEffect(() => {
    const loadData = async () => {
      const postRes = await fetch(API);
      const postData = await postRes.json();

      

      const photoRes = await fetch(
        "https://api.unsplash.com/photos/random?count=10&client_id=3BwqlxEPlNsg2a32y9pd73jHPV4MrGfRJbjC4nUmwcw"
      );
      const photoData = await photoRes.json();

      const merged = postData.slice(0, 8).map((post, index) => ({
        ...post,
        image: photoData[index]?.urls?.regular,
        avatar: photoData[index]?.urls?.thumb, 
      }));

      setPosts(merged);
    };

    loadData();
    console.log("Hi this is useEffect");
  }, []);



  return (
    <div className="min-h-screen bg-[#f0f2f5] text-[#1c1e21]">
      <header className="sticky top-0 z-30 border-b border-[#dddfe2] bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#1877f2] text-2xl font-bold text-white">
              f
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Search Facebook"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="hidden w-64 rounded-full bg-[#f0f2f5] px-4 py-2 text-sm outline-none md:block"
            />

            {filteredUsers.length > 0 && (
  <div className="absolute top-14 left-4 w-72 bg-white shadow-lg rounded-xl p-2 z-50">
    {filteredUsers.map((user) => (
      <div
        key={user}
        className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f0f2f5] cursor-pointer"
      >
        <img
          src={posts.find((p) => p.userId === user)?.avatar}
          alt="user"
          className="h-8 w-8 rounded-full object-cover"
        />
        <p className="text-sm font-medium">User {user}</p>
      </div>
    ))}
  </div>
)}
            </div>
            
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            <button className="rounded-lg border-b-4 border-[#1877f2] px-10 py-3 text-[#1877f2]">
              Home
            </button>
            <button className="rounded-lg px-10 py-3 text-[#65676b] hover:bg-[#f0f2f5]">
              Watch
            </button>
            <button className="rounded-lg px-10 py-3 text-[#65676b] hover:bg-[#f0f2f5]">
              Marketplace
            </button>
            <button className="rounded-lg px-10 py-3 text-[#65676b] hover:bg-[#f0f2f5]">
              Groups
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button className="grid h-10 w-10 place-items-center rounded-full bg-[#e4e6eb] text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>

            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-[#e4e6eb] text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
              </svg>

            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-[#e4e6eb] text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
              </svg>
            </button>
            <img
                src={posts[0]?.avatar}
                alt="profile"
                className="h-10 w-10 rounded-full object-cover"
              />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-6 xl:grid-cols-[300px_minmax(500px,680px)_300px]">
        <aside className="hidden h-[calc(100vh-90px)] overflow-y-auto xl:block">
          <div className="space-y-1">
            <div className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-[#e4e6eb]">
              <img
                src={posts[0]?.avatar}
                alt="profile"
                className="h-10 w-10 rounded-full object-cover"
              />
              <p className="font-medium">Prerana Bhujel</p>
            </div>
            {leftMenu.map((item) => (
              <div
                key={item}
                className="rounded-lg px-3 py-2 font-medium hover:bg-[#e4e6eb]"
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        <section className="mx-auto w-full max-w-[680px] space-y-4">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img
                src={posts[0]?.avatar}
                alt="user"
                className="h-10 w-10 rounded-full object-cover"
              />
              <input
                type="text"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind, User?"
                className="w-full rounded-full bg-[#f0f2f5] px-4 py-2 text-sm outline-none"
              />

            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#dddfe2] pt-3 text-sm font-medium text-[#65676b]">
              <button className="rounded-md py-2 hover:bg-[#f0f2f5]">
                📹 Live video
              </button>
              <button className="rounded-md py-2 hover:bg-[#f0f2f5]">
                🖼 Photo/video
              </button>
              <button className="rounded-md py-2 hover:bg-[#f0f2f5]">
                😊 Feeling/activity
              </button>
             
            </div>
             <button
                onClick={createPost}
                className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg"
              >
                 Post
              </button>
              
          </div>

          {posts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="flex items-center justify-between px-4 pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt="user"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">User {post.userId}</p>
                    <p className="text-xs text-[#65676b]">2h · Public</p>
                  </div>
                </div>
                <button
                  onClick={() => deletePost(post.id)}
                  className="rounded-full px-2 py-1 text-sm text-red-500 hover:bg-[#f0f2f5]"
                >
                   Delete
                </button>

                <button
                  onClick={() => {
                  const newTitle = prompt("Edit title:", post.title);
                  const newBody = prompt("Edit body:", post.body);

                  if (newTitle && newBody) {
                  updatePost(post.id, newTitle, newBody);
                  }
                  }}
                    className="rounded-full px-2 py-1 text-sm text-blue-500 hover:bg-[#f0f2f5]"
                  >
                    Edit
                  </button>

              </div>

              <p className="px-4 py-3 text-[15px] leading-6 text-[#1c1e21]">
                {post.title}
              </p>
              <p className="px-4 pb-3 text-sm text-[#65676b]">{post.body}</p>

              {post.image && (
                <img src={post.image} alt="post visual" className="h-[420px] w-full object-cover" />
              )}

              <div className="flex items-center justify-between px-4 py-2 text-sm text-[#65676b]">
                <p>👍 ❤️ 234</p>
                <p>31 comments · 9 shares</p>
              </div>

              <div className="grid grid-cols-3 border-t border-[#dddfe2] px-2 py-1 text-sm font-medium text-[#65676b]">
                <button className="rounded-md py-2 hover:bg-[#f0f2f5]">Like</button>
                <button className="rounded-md py-2 hover:bg-[#f0f2f5]">Comment</button>
                <button className="rounded-md py-2 hover:bg-[#f0f2f5]">Share</button>
              </div>
            </article>
          ))}
        </section>

        <aside className="hidden h-[calc(100vh-90px)] overflow-y-auto xl:block">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-[#65676b]">Contacts</h3>
            <div className="space-y-2">
              {contacts.map((name) => (
                <div key={name} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-[#f0f2f5]">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-[#1877f2] text-xs font-semibold text-white">
                    {name
                      .split(" ")
                      .map((chunk) => chunk[0])
                      .join("")}
                  </div>
                  <p className="text-sm font-medium">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
