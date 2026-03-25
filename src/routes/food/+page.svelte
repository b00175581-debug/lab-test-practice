<script>
    import { isNeutral } from '$lib/util/useful_functions.js';
    import foods from '$lib/data/foods.json';
</script>

<svelte:head>
    <title>-- food --</title>
</svelte:head>

<h1>Foods</h1>

<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Ph</th>
            <th>Status</th>
        </tr>
    </thead>
    <tbody>
        {#each foods as food}
        <tr>
            <td>{food.name}</td>
            <td>{food.ph}</td>
            <td>{isNeutral(food.ph) ? 'Neutral' : 'Acidic or alkaline'}</td>
        </tr>
        {/each}
    </tbody>
</table>