Vue.filter("currency", function (value) {
  return "Rp " + Number(value).toLocaleString("id-ID");
});

Vue.filter("tanggal", function (value) {
  if (!value) return "";

  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
});

Vue.component("do-tracking", {
  props: ["data", "paket", "ekspedisi"],

  template: `

<div class="card">


<h2>
🚚 Tracking Delivery Order
</h2>



<!-- SEARCH -->

<div class="filter-area">


<input

v-model="keyword"

@keyup.enter="cari"

@keyup.esc="reset"

placeholder="Cari Nomor DO / NIM">


<button

class="btn btn-primary"

@click="cari">

Cari

</button>


<button

class="btn btn-danger"

@click="reset">

Reset

</button>


</div>





<!-- TAMBAH DO -->


<div class="form-create">


<h3>
➕ Tambah Delivery Order
</h3>



<input

v-model="form.nim"

placeholder="Masukkan NIM">



<input

v-model="form.nama"

placeholder="Masukkan Nama Mahasiswa">





<select v-model="form.ekspedisi">


<option value="">

-- Pilih Ekspedisi --

</option>



<option

v-for="e in ekspedisi"

:key="e.kode"

:value="e.kode">

{{e.kode}} - {{e.nama}}

</option>


</select>






<select v-model="form.kodePaket">


<option value="">

-- Pilih Paket --

</option>



<option

v-for="p in paket"

:key="p.kode"

:value="p.kode">


{{p.kode}} - {{p.nama}}


</option>


</select>






<div

v-if="paketDipilih"

class="package-box">


<h3>
📦 Detail Paket
</h3>


<p>
Kode :

<b>
{{paketDipilih.kode}}
</b>

</p>



<p>

Nama :

<b>
{{paketDipilih.nama}}
</b>

</p>



<ul>

<li

v-for="item in paketDipilih.isi">

{{item}}

</li>


</ul>



<p>

Harga :

<b>

{{paketDipilih.harga | currency}}

</b>

</p>


</div>






<button

class="btn btn-success"

@click="tambahDO">


Simpan DO


</button>



</div>









<!-- LIST TRACKING -->


<h3>
📍 Data Tracking
</h3>



<div

v-for="item in hasil"

:key="item.nomor"

class="tracking-card">





<h2>

{{item.nomor}}

</h2>




<p>

<b>Status :</b>


<span class="status aman">

{{item.status}}

</span>


</p>




<p>

NIM :

{{item.nim}}

</p>



<p>

Nama :

{{item.nama}}

</p>



<p>

Ekspedisi :

{{item.ekspedisi}}

</p>




<p>

Tanggal Kirim :

{{item.tanggalKirim}}

</p>




<p>

Total :

{{item.total | currency}}

</p>







<h3>
🚚 Progress Pengiriman
</h3>





<div

v-for="p in item.perjalanan"

class="timeline">


<b>

{{p.waktu}}

</b>


<br>


{{p.keterangan}}


</div>






<input

v-model="progressText"

placeholder="Tambah progress pengiriman">





<button

class="btn btn-primary"

@click="tambahProgress(item)">


Tambah Status


</button>




</div>




</div>


`,

  data() {
    return {
      keyword: "",

      hasil: [],

      progressText: "",

      form: {
        nim: "",

        nama: "",

        ekspedisi: "",

        kodePaket: "",
      },
    };
  },

  created() {
    this.loadData();
  },

  computed: {
    paketDipilih() {
      return this.paket.find((p) => p.kode === this.form.kodePaket);
    },
  },

  methods: {
    loadData() {
      this.hasil = [];

      this.data.forEach((x) => {
        let nomor = Object.keys(x)[0];

        let data = x[nomor];

        this.hasil.push({
          nomor: nomor,

          ...data,
        });
      });
    },

    cari() {
      let key = this.keyword.toLowerCase();

      this.hasil = this.hasil.filter((item) => {
        return item.nomor.toLowerCase().includes(key) || item.nim.includes(key);
      });
    },

    reset() {
      this.keyword = "";

      this.loadData();
    },

    tambahDO() {
      if (
        !this.form.nim ||
        !this.form.nama ||
        !this.form.ekspedisi ||
        !this.form.kodePaket
      ) {
        alert("Semua data wajib diisi");

        return;
      }

      let tahun = new Date().getFullYear();

      let nomor =
        "DO" + tahun + "-" + String(this.hasil.length + 1).padStart(3, "0");

      let baru = {
        nomor: nomor,

        nim: this.form.nim,

        nama: this.form.nama,

        status: "Menunggu Pengiriman",

        ekspedisi: this.form.ekspedisi,

        tanggalKirim: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),

        paket: this.paketDipilih.kode,

        total: this.paketDipilih.harga,

        perjalanan: [
          {
            waktu: new Date().toLocaleString("id-ID"),

            keterangan: "Delivery Order dibuat",
          },
        ],
      };

      this.hasil.push(baru);

      alert("DO berhasil dibuat : " + nomor);

      this.form = {
        nim: "",

        nama: "",

        ekspedisi: "",

        kodePaket: "",
      };
    },

    tambahProgress(item) {
      if (!this.progressText) {
        alert("Isi progress terlebih dahulu");

        return;
      }

      item.perjalanan.push({
        waktu: new Date().toLocaleString("id-ID"),

        keterangan: this.progressText,
      });

      this.progressText = "";
    },
  },
});
