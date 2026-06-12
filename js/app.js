const app = new Vue({
  el: "#app",

  data() {
    return {
      tab: "stok",

      state: {
        stok: [],

        tracking: [],

        paket: [],

        pengirimanList: [],

        upbjjList: [],

        kategoriList: [],
      },
    };
  },

  created() {
    API.getData()

      .then((data) => {
        this.state.stok = data.stok;

        this.state.tracking = data.tracking;

        this.state.paket = data.paket;

        this.state.pengirimanList = data.pengirimanList;

        this.state.upbjjList = data.upbjjList;

        this.state.kategoriList = data.kategoriList;
      });
  },

  methods: {
    tambahData(item) {
      this.state.stok.push(item);
    },

    hapusData(kode) {
      this.state.stok = this.state.stok.filter((item) => item.kode !== kode);
    },
  },
});
