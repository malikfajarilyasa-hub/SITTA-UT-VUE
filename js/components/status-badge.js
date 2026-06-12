Vue.component(
  "status-badge",

  {
    props: ["qty", "safety"],

    template: `
<span :class="statusClass">

{{status}}

</span>

`,

    computed: {
      status() {
        if (this.qty === 0) return "🔴 Kosong";

        if (this.qty < this.safety) return "🟠 Menipis";

        return "🟢 Aman";
      },

      statusClass() {
        if (this.qty === 0) return "danger";

        if (this.qty < this.safety) return "warning";

        return "safe";
      },
    },
  },
);
