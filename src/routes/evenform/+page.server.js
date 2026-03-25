export function load({ cookies }){
    return {
        number: cookies.get('number') ?? null
    };
}

export const actions = {
    default: async ({ request, cookies}) => {
        const data = await request.formData();
        const number = data.get('number');

        cookies.set('number', number, {path: '/' });

        return {formNumber: number};

    }
}