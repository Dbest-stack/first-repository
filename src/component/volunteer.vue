<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
      <h2 class="text-2xl font-bold text-center mb-6">Volunteer Registration</h2>

      <form @submit.prevent="submitForm" class="space-y-4">
        <!-- Full Name -->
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

        <!-- Event -->
        <div>
          <label class="block text-sm font-medium">Event</label>
          <input
            v-model="form.event"
            type="event"
            placeholder="Enter event"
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

        <!-- Skills -->
        <div>
          <label class="block text-sm font-medium">Skills</label>
          <input
            v-model="form.skills"
            type="text"
            placeholder="e.g. Teaching, First Aid, Event Support"
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Address -->
        <div>
          <label class="block text-sm font-medium">Address</label>
          <input
            v-model="form.address"
            type="tel"
            placeholder="Enter your address"
            required
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- location -->
        <div>
          <label class="block text-sm font-medium">Location</label>
          <input
            v-model="form.location"
            type="tel"
            placeholder="Enter your location"
            required
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <!-- Joined-at -->
        <div>
          <label class="block text-sm font-medium">Joined-at</label>
          <select
            v-model="form.availability"
            class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
          >
            <option disabled value="">Select availability</option>
            <option>Weekdays</option>
            <option>Weekends</option>
            <option>Evenings</option>
            <option>Mornings</option>
          </select>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>

      <!-- Success Message -->
      <p v-if="successMessage" class="text-blue-600 mt-4 text-center">
        {{ successMessage }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "VolunteerForm",
  data() {
    return {
      form: {
        name: "",
        email: "",
        phone: "",
        skills: "",
        availability: ""
      },
      successMessage: ""
    };
  },
  methods: {
    submitForm() {
      console.log("Volunteer Data:", this.form);

      this.successMessage = "Thank you for volunteering! ✅";

      // Reset form
      this.form = {
        name: "",
        email: "",
        phone: "",
        skills: "",
        availability: ""
      };
    }
  }
};
</script>
