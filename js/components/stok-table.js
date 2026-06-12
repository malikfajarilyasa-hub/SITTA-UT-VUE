Vue.filter("currency", function (value) {
  return "Rp " + Number(value).toLocaleString("id-ID");
});

Vue.filter("buah", function (value) {
  return value + " buah";
});

Vue.component("ba-stock-table", {
  props: ["data", "upbjjList", "kategoriList"],

  template: `


<div class="card">


<h2>
📚 Stok Bahan Ajar UT
</h2>





<!-- FORM TAMBAH EDIT -->


<div class="form-create">


<h3>
{{editMode ? "✏️ Edit Data" : "➕ Tambah Data"}}
</h3>



<input

v-model="form.kode"

placeholder="Kode Mata Kuliah"

>



<input

v-model="form.judul"

placeholder="Judul Mata Kuliah"

>




<select v-model="form.kategori">


<option value="">
Pilih Kategori
</option>


<option

v-for="k in kategoriList"

:key="k"

:value="k">


{{k}}

</option>


</select>






<select v-model="form.upbjj">


<option value="">
Pilih UT Daerah
</option>



<option

v-for="u in upbjjList"

:key="u"

:value="u">


{{u}}

</option>



</select>







<input

v-model="form.lokasiRak"

placeholder="Lokasi Rak"

>




<input

type="number"

v-model.number="form.harga"

placeholder="Harga"

>




<input

type="number"

v-model.number="form.qty"

placeholder="Jumlah Stok"

>




<input

type="number"

v-model.number="form.safety"

placeholder="Safety Stock"

>





<button

class="btn btn-success"

@click="simpan"


>


{{editMode ? "Update" : "Simpan"}}


</button>





<button

v-if="editMode"

class="btn btn-danger"

@click="batalEdit">


Batal


</button>



</div>









<!-- FILTER -->


<div class="filter-area">


<h3>
🔎 Filter
</h3>




<input

v-model="search"

placeholder="Cari Judul"

>





<select v-model="filterUpbjj">


<option value="">
Semua UT Daerah
</option>


<option

v-for="u in upbjjList"

:value="u">


{{u}}

</option>



</select>







<select

v-model="filterKategori"

v-if="filterUpbjj">


<option value="">
Semua Kategori
</option>


<option

v-for="k in kategoriByUpbjj"

:value="k">


{{k}}

</option>



</select>






<select v-model="filterStock">


<option value="">
Semua Stok
</option>


<option value="menipis">

Stok Menipis

</option>



<option value="kosong">

Stok Kosong

</option>



</select>





<select v-model="sort">


<option value="">
Urutkan
</option>


<option value="judul">
Judul
</option>


<option value="qty">
Stok
</option>


<option value="harga">
Harga
</option>



</select>





<button

class="btn btn-danger"

@click="reset">


Reset


</button>



</div>









<table>


<thead>


<tr>

<th>Kode</th>

<th>Judul</th>

<th>Kategori</th>

<th>UT Daerah</th>

<th>Rak</th>

<th>Harga</th>

<th>Qty</th>

<th>Safety</th>

<th>Status</th>

<th>Aksi</th>


</tr>


</thead>





<tbody>


<tr

v-for="item in hasilFilter"

:key="item.kode"

>


<td>{{item.kode}}</td>


<td>{{item.judul}}</td>


<td>{{item.kategori}}</td>


<td>{{item.upbjj}}</td>


<td>{{item.lokasiRak}}</td>


<td>{{item.harga | currency}}</td>


<td>{{item.qty | buah}}</td>


<td>{{item.safety | buah}}</td>





<td>


<span

v-if="item.qty===0"

class="status kosong"

:title="item.catatanHTML">


🔴 Kosong

</span>



<span

v-else-if="item.qty < item.safety"

class="status menipis"

:title="item.catatanHTML">


🟠 Menipis

</span>



<span

v-else

class="status aman"

:title="item.catatanHTML">


🟢 Aman

</span>



</td>





<td>


<button

class="btn btn-primary"

@click="edit(item)">


Edit


</button>





<button

class="btn btn-danger"

@click="hapus(item.kode)">


Hapus


</button>



</td>




</tr>



</tbody>


</table>



</div>


`,

  data() {
    return {
      search: "",

      filterUpbjj: "",

      filterKategori: "",

      filterStock: "",

      sort: "",

      editMode: false,

      form: {},
    };
  },

  computed: {
    kategoriByUpbjj() {
      return [
        ...new Set(
          this.data

            .filter((x) => x.upbjj === this.filterUpbjj)

            .map((x) => x.kategori),
        ),
      ];
    },

    hasilFilter() {
      let data = this.data.slice();

      if (this.search) {
        data = data.filter((x) =>
          x.judul

            .toLowerCase()

            .includes(this.search.toLowerCase()),
        );
      }

      if (this.filterUpbjj) {
        data = data.filter((x) => x.upbjj === this.filterUpbjj);
      }

      if (this.filterKategori) {
        data = data.filter((x) => x.kategori === this.filterKategori);
      }

      if (this.filterStock === "menipis") {
        data = data.filter((x) => x.qty < x.safety && x.qty > 0);
      }

      if (this.filterStock === "kosong") {
        data = data.filter((x) => x.qty === 0);
      }

      if (this.sort === "judul") {
        data.sort((a, b) => a.judul.localeCompare(b.judul));
      }

      if (this.sort === "qty") {
        data.sort((a, b) => a.qty - b.qty);
      }

      if (this.sort === "harga") {
        data.sort((a, b) => a.harga - b.harga);
      }

      return data;
    },
  },

  methods: {
    simpan() {
      if (
        !this.form.kode ||
        !this.form.judul ||
        !this.form.kategori ||
        !this.form.upbjj
      ) {
        alert("Data belum lengkap");

        return;
      }

      if (this.editMode) {
        let index = this.data.findIndex((x) => x.kode === this.form.kode);

        this.data[index] = {
          ...this.form,
        };
      } else {
        this.$emit(
          "tambah-data",

          {
            ...this.form,

            catatanHTML: "Data baru",
          },
        );
      }

      this.resetForm();
    },

    edit(item) {
      this.editMode = true;

      this.form = { ...item };
    },

    batalEdit() {
      this.resetForm();
    },

    resetForm() {
      this.editMode = false;

      this.form = {
        kode: "",

        judul: "",

        kategori: "",

        upbjj: "",

        lokasiRak: "",

        harga: 0,

        qty: 0,

        safety: 0,
      };
    },

    hapus(kode) {
      if (confirm("Yakin hapus data?")) {
        this.$emit(
          "hapus-data",

          kode,
        );
      }
    },

    reset() {
      this.search = "";

      this.filterUpbjj = "";

      this.filterKategori = "";

      this.filterStock = "";

      this.sort = "";
    },
  },
});
