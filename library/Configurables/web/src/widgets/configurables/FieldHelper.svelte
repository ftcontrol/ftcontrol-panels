<script lang="ts">
  import type { ExtendedType } from "../../types"
  import Field from "./Field.svelte"

  let { item, indent = 0, query = "" }: { item: ExtendedType; indent: number; query?: string } = $props()
</script>

<Field {item} {indent} {query} />
