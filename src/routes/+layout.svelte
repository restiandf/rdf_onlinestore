<script lang="ts">
  import '../app.css';
  import LiveChat from '#lib/components/LiveChat.svelte';
  import SearchModal from '#lib/components/SearchModal.svelte';
  import SizeGuideModal from '#lib/components/SizeGuideModal.svelte';
  import Toast from '#lib/components/Toast.svelte';

  let { children } = $props();
</script>

{@render children()}
<SearchModal />
<SizeGuideModal />
<LiveChat />
<Toast />
