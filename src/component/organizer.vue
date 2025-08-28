<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
      <h2 class="text-2xl font-bold text-center mb-6">Organizer Registration</h2>

      <form @submit.prevent="submitForm" class="space-y-4">
        <!-- Name -->
        <div>
          <label class="block text-sm font-medium">Full Name</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Enter your full name"
            required
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-medium">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="Enter your email"
            required
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Phone -->
        <div>
          <label class="block text-sm font-medium">Phone</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="Enter your phone number"
            required
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Organization -->
        <div>
          <label class="block text-sm font-medium">Organization Name</label>
          <input
            v-model="form.organization"
            type="text"
            placeholder="Enter your organization"
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Location -->
        <div>
          <label class="block text-sm font-medium">Location</label>
          <input
            v-model="form.location"
            type="text"
            placeholder="Enter your location"
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Event Details -->
        <div>
          <label class="block text-sm font-medium">Event Details</label>
          <textarea
            v-model="form.eventDetails"
            rows="3"
            placeholder="Briefly describe your event"
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>

      <!-- Success Message -->
      <p v-if="successMessage" class="text-green-600 mt-4 text-center">
        {{ successMessage }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "OrganizerForm",
  data() {
    return {
      form: {
        name: "",
        email: "",
        phone: "",
        organization: "",
        eventDetails: "",
        location: ""
      },
      successMessage: ""
    };
  },
  methods: {
    submitForm() {
      // For now, just log the form data
      console.log("Organizer Data:", this.form);

      // Show success message
      this.successMessage = "Form submitted successfully! ✅";

      // Reset form
      this.form = {
        name: "",
        email: "",
        phone: "",
        organization: "",
        eventDetails: "",
        location: ""
      };
    }
  }
};
</script>
