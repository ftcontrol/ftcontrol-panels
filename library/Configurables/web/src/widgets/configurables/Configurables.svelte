<script lang="ts">
  import { Button, TextInput, Toggle } from "ftc-panels"

  import { onMount, setContext } from "svelte"
  import type { ExtendedType, GenericTypeJson } from "../../types"
  import Manager from "../../manager"
  import Arrow from "../Arrow.svelte"
  import Field from "./Field.svelte"
  import { matchesField, matchesText, normalizeQuery } from "./search"

  let { manager }: { manager: Manager } = $props()

  setContext("manager", manager)

  onMount(() => {
    manager.state.onChange(
      manager.CONFIGURABLES_KEY,
      (data: Record<string, GenericTypeJson[]>) => {
        const newConfigurables: Record<string, ExtendedType[]> = {}

        for (const key in data) {
          const incomingArray = data[key]
          const existingArray = configurables[key] || []

          newConfigurables[key] = incomingArray.map((incomingItem, index) => {
            const existingItem = existingArray.find(
              (it) => it.id === incomingItem.id,
            )

            const extendItem = (
              item: GenericTypeJson,
              existing?: ExtendedType,
            ): ExtendedType => {
              return {
                ...item,
                value: existing?.value ?? item.value,
                isValid: existing?.isValid ?? true,
                valueString: item.value,
                newValueString: existing?.value ?? item.value,
                customValues: item.customValues?.map((subItem, subIndex) =>
                  extendItem(
                    subItem,
                    existing?.customValues?.find((it) => it.id === subItem.id),
                  ),
                ),
              }
            }

            return extendItem(incomingItem, existingItem)
          })
        }

        configurables = newConfigurables
      },
    )
  })

  let configurables: Record<string, ExtendedType[]> = $state({})
  let search = $state("")
  let query = $derived(normalizeQuery(search))
  let searching = $derived(query !== "")

  let filteredGroups = $derived.by(() => {
    const groups: {
      key: string
      title: string
      items: ExtendedType[]
      query: string
    }[] = []

    for (const [key, items] of Object.entries(configurables)) {
      const title = key.split(".").pop() ?? key

      if (!searching) {
        groups.push({ key, title, items, query: "" })
        continue
      }

      if (matchesText(title, query)) {
        groups.push({ key, title, items, query: "" })
        continue
      }

      const matchedItems = items.filter((item) => matchesField(item, query))
      if (matchedItems.length > 0) {
        groups.push({ key, title, items: matchedItems, query })
      }
    }

    return groups
  })

  let changes = $derived.by(() => {
    var result: ChangeJson[] = []

    for (const [key, items] of Object.entries(configurables)) {
      const filtered = items
        .filter(
          (item) => item.isValid && item.valueString !== item.newValueString,
        )
        .map((it) => {
          return {
            id: it.id,
            newValueString: it.newValueString,
          }
        })

      if (filtered.length > 0) {
        result = [...result, ...filtered]
      }
    }

    return result
  })
</script>

<nav>
  <div class="search">
    <TextInput bind:value={search} placeholder="Search configurables" />
  </div>
  <Button
    onclick={() => {
      manager.socket.sendMessage("updatedConfigurable", changes)
    }}
    disabled={changes.length == 0}>Update All</Button
  >
</nav>
{#if searching && filteredGroups.length === 0}
  <p>No matching configurables</p>
{:else}
  {#each filteredGroups as group (group.key)}
    {#key searching}
      <Toggle defaultOpen={searching}>
        {#snippet trigger({ isOpen }: { isOpen: boolean })}
          <h3>
            <Arrow {isOpen} />
            {group.title}
          </h3>
        {/snippet}
        {#snippet content({ close }: { close: () => void })}
          <div class="container">
            {#each group.items as item (item.id)}
              <Field {item} query={group.query} />
            {/each}
          </div>
        {/snippet}
      </Toggle>
    {/key}
  {/each}
{/if}
<br />

<style>
  nav {
    margin-bottom: var(--padding);
    display: flex;
    align-items: center;
    gap: calc(var(--padding) / 2);
  }
  .search {
    display: flex;
    flex: 1 1 0;
    min-width: 0;
  }
  .search :global(input) {
    min-width: 0;
  }
  h3 {
    margin: 0;
    margin-bottom: var(--padding);
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: calc(var(--padding) / 1.5);
    margin-bottom: var(--padding);
  }
</style>
