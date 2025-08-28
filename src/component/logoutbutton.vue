<template>
  <button @click="handleLogout"
    class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">
    Logout
  </button>
</template>

<script>
export default {
  methods: {
    handleLogout() {
      // ❌ Remove token
      localStorage.removeItem("token");
      // Redirect to login (reload page or use router if available)
      window.location.reload();
    }
  }
};
</script>
