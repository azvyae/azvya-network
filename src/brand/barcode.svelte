<script lang="ts">
/** Decorative barcode with the house caption; it never implies it scans. */
let { class: className = "", code }: { class?: string; code: string } =
    $props();
</script>

<div aria-hidden="true" class={["az-barcode", className]}>
    <div class="bars"></div>
    <small>(01) 0 {new Date().getFullYear()} AZVYA.DEV {code}</small>
</div>
