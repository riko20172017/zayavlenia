async function loadJson (url) {
    try {
        let response = await fetch(url);
        let res = await response.json();
    } catch (error) {
        console.log(error)
    }
}

loadJson("google.com")