<template>
  <div class="flex min-h-screen bg-gray-100">
    <aside class="w-64 bg-white shadow-md hidden md:block">
      <div class="p-4 font-bold text-lg">My Dashboard</div>
      <nav>
        <ul>
          <li class="p-4 hover:bg-gray-200 cursor-pointer">Profile</li>
          <li class="p-4 hover:bg-gray-200 cursor-pointer">Overview</li>
          <li class="p-4 hover:bg-gray-200 cursor-pointer">Analytics</li>
          <li class="p-4 hover:bg-gray-200 cursor-pointer">Settings</li>
        </ul>
      </nav>
    </aside>

    <div class="flex-1 p-6">
      <h1 class="text-2xl font-bold mb-4">Welcome to your Dashboard 🎉</h1>
      <p class="text-gray-600">This is where your charts, stats, and reports will show.</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "Dashboard",
};
</script>
