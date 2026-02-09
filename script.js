function postsComponent() {
  return {
    posts: [],
    loading: true,
    error: null,

    async fetchPosts() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        if (!res.ok) throw new Error("Failed to fetch posts");
        this.posts = await res.json();
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    }
  };
}

function usersComponent() {
  return {
    users: [],
    loading: true,
    error: null,

    async fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
        if (!res.ok) throw new Error("Failed to fetch users");
        this.users = await res.json();
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    }
  };
}
