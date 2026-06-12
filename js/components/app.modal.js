Vue.component(
  "app-modal",

  {
    props: ["show", "title", "message"],

    template: `

<div 
v-if="show"
class="modal-overlay">


<div class="modal-box">


<h3>
{{title}}
</h3>


<p>
{{message}}
</p>



<div class="modal-action">


<button

class="btn btn-danger"

@click="$emit('confirm')">

Ya, Hapus

</button>



<button

class="btn btn-secondary"

@click="$emit('close')">

Batal

</button>


</div>


</div>


</div>


`,
  },
);
