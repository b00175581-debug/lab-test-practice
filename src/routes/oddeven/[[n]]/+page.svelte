<script>
    import { isEven } from '$lib/util/useful_functions.js';
    let {data} = $props();
    </script>

    <svelte:head>
        <title>-- oddeven --</title>
    </svelte:head>

    {#if data.n === undefined}
        <h1>Error - missing parameter</h1>
        <p>you have to provide a number at the end of the URL, e.g. /oddeven/6/</p>
        {:else}
            <p>{data.n} is an {isEven(Number(data.n)) ? 'EVEN' : 'ODD'} number</p>
            {/if}