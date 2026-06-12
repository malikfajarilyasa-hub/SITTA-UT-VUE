Vue.filter("currency", function (value) {
  return "Rp " + Number(value).toLocaleString("id-ID");
});

Vue.component(
  "order-form",

  {
    props: ["paket", "ekspedisi"],

    template: `

<div class="card">


<h2>
📦 Pemesanan Bahan Ajar UT
</h2>




<div class="form-create">



<h3>
Data Pemesan
</h3>



<input

v-model="form.nim"

placeholder="Masukkan NIM">





<input

v-model="form.nama"

placeholder="Masukkan Nama Lengkap">






<h3>
Pilih Jenis Pengiriman
</h3>




<select

v-model="form.ekspedisi">


<option value="">

-- Pilih Pengiriman --

</option>




<option

v-for="e in ekspedisi"

:key="e.kode"

:value="e.kode">


{{e.kode}} -
{{e.nama}}



</option>


</select>







<h3>
Pilih Paket Bahan Ajar
</h3>




<select

v-model="form.kodePaket">


<option value="">

-- Pilih Paket --

</option>





<option

v-for="p in paket"

:key="p.kode"

:value="p.kode">


{{p.kode}} -
{{p.nama}}


</option>



</select>







<!-- DETAIL PAKET -->


<div

v-if="paketDipilih"

class="package-box">



<h3>
📋 Detail Paket
</h3>



<p>

Kode Paket :

<b>

{{paketDipilih.kode}}

</b>


</p>





<p>

Nama Paket :

<b>

{{paketDipilih.nama}}

</b>


</p>







<p>

Isi Paket :

</p>




<ul>


<li

v-for="item in paketDipilih.isi"

:key="item">


{{item}}


</li>



</ul>





<p>

Total Harga :

<b>

{{paketDipilih.harga | currency}}

</b>


</p>





<p>

Pengiriman :

<b>

{{namaEkspedisi}}

</b>


</p>




</div>







<button

class="btn btn-success"

@click="simpanPesanan">


Simpan Pesanan


</button>






</div>





<!-- HASIL PESANAN -->


<div

v-if="pesanan"

class="tracking-card">



<h3>
✅ Detail Pesanan
</h3>




<p>

NIM :

{{pesanan.nim}}

</p>



<p>

Nama :

{{pesanan.nama}}

</p>




<p>

Paket :

{{pesanan.paket}}

</p>




<p>

Pengiriman :

{{pesanan.pengiriman}}

</p>




<p>

Total :

{{pesanan.total | currency}}

</p>



</div>





</div>



`,

    data() {
      return {
        form: {
          nim: "",

          nama: "",

          ekspedisi: "",

          kodePaket: "",
        },

        pesanan: null,
      };
    },

    computed: {
      paketDipilih() {
        return this.paket.find((p) => p.kode === this.form.kodePaket);
      },

      namaEkspedisi() {
        let data = this.ekspedisi.find((e) => e.kode === this.form.ekspedisi);

        return data ? data.kode + " - " + data.nama : "";
      },
    },

    methods: {
      simpanPesanan() {
        if (
          !this.form.nim ||
          !this.form.nama ||
          !this.form.ekspedisi ||
          !this.form.kodePaket
        ) {
          alert("Semua data pemesanan wajib diisi");

          return;
        }

        this.pesanan = {
          nim: this.form.nim,

          nama: this.form.nama,

          paket: this.paketDipilih.nama,

          pengiriman: this.namaEkspedisi,

          total: this.paketDipilih.harga,
        };

        alert(
          `
PESANAN BERHASIL

NIM :
${this.pesanan.nim}

Nama :
${this.pesanan.nama}

Paket :
${this.pesanan.paket}

Pengiriman :
${this.pesanan.pengiriman}

Total :
Rp ${this.pesanan.total.toLocaleString("id-ID")}

`,
        );
      },
    },
  },
);
