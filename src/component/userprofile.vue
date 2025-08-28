<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
      <div class="flex flex-col items-center">
        <!-- Avatar -->
        <img
          :src="user.avatar"
          alt="User Avatar"
          class="w-24 h-24 rounded-full shadow-md mb-4"
        />

        <!-- Name & Email -->
        <h2 class="text-2xl font-bold text-gray-800">{{ user.name }}</h2>
        <p class="text-gray-500">{{ user.email }}</p>

        <!-- Bio -->
        <p class="text-center text-gray-600 mt-3">
          {{ user.bio }}
        </p>

        <!-- Edit Button -->
        <button
          @click="isEditing = !isEditing"
          class="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          {{ isEditing ? "Cancel" : "Edit Profile" }}
        </button>

        <!-- Edit Form -->
        <div v-if="isEditing" class="w-full mt-6">
          <form @submit.prevent="updateProfile" class="space-y-4">
            <div>
              <label class="block text-sm font-medium">Full Name</label>
              <input v-model="form.name" type="text"
                class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400" />
            </div>

            <div>
              <label class="block text-sm font-medium">Email</label>
              <input v-model="form.email" type="email"
                class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400" />
            </div>

            <div>
              <label class="block text-sm font-medium">Bio</label>
              <textarea v-model="form.bio" rows="3"
                class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"></textarea>
            </div>

            <button type="submit"
              class="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition">
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserProfile",
  data() {
    return {
      user: {
        name: "David Tijani",
        email: "tijanidavid.com",
        avatar: "https://i.pravatar.cc/150?img=3",
        bio: "Frontend Developer passionate about Vue & Tailwind CSS."
      },
      isEditing: false,
      form: {
        name: "",
        email: "",
        bio: ""
      }
    };
  },
  methods: {
    updateProfile() {
      this.user = { ...this.user, ...this.form }; // update user with form data
      this.isEditing = false;
    }
  },
  mounted() {
    // Initialize form with user data
    this.form = { ...this.user };
  }
};
</script>
