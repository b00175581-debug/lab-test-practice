<script>
    import { isEven } from '$lib/util/useful_functions.js';
    let {data, form} = $props();
    </script>

    <svelte:head>
        <title>-- evenform --</title>
    </svelte:head>

    <h1>Even Form</h1>

    <form method="POST">
    <label> Enter a number: <input type= "number" name = "number" /></label>
    <button type="submit">Check if Even</button>
    </form>

    {#if form?.formNumber} 
        <p>{form.formNumber} is an {isEven(Number(form.formNumber)) ? 'EVEN' : 'ODD'} number</p>
    {/if}