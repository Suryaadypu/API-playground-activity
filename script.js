// Global toggle for loading overlays
function toggleLoading(cardId, isLoading) {
    const overlay = document.getElementById(`${cardId}-loading`);
    if (isLoading) {
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
    }
}

// 1. Dog Finder API
const btnGetDog = document.getElementById('btn-get-dog');
const btnCopyDog = document.getElementById('btn-copy-dog');
const dogImg = document.getElementById('dog-img');
const dogImgCol = document.querySelector('#dog-img-container .placeholder-icon');
const dogBreedText = document.getElementById('dog-breed');
let currentDogUrl = '';

btnGetDog.addEventListener('click', async () => {
    try {
        toggleLoading('dog', true);
        const res = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!res.ok) throw new Error('Failed to fetch dog image');
        const data = await res.json();
        
        currentDogUrl = data.message;
        
        // Parse breed from URL, formats: /breeds/hound-afghan/ or /breeds/akita/
        const breedRegex = /breeds\/([a-zA-Z0-9-]+)\//;
        const match = currentDogUrl.match(breedRegex);
        let breed = 'Unknown';
        if(match && match[1]) {
            breed = match[1].replace('-', ' ');
        }
        
        dogImg.src = currentDogUrl;
        dogImg.addEventListener('load', () => {
            dogImg.style.display = 'block';
            dogImgCol.style.display = 'none';
        }, { once: true });
        
        dogBreedText.textContent = breed;
        dogBreedText.classList.remove('error-text');
        
        btnCopyDog.disabled = false;
        
    } catch (err) {
        dogBreedText.textContent = 'Error loading dog';
        dogBreedText.classList.add('error-text');
    } finally {
        toggleLoading('dog', false);
    }
});

btnCopyDog.addEventListener('click', () => {
    if(!currentDogUrl) return;
    navigator.clipboard.writeText(currentDogUrl).then(() => {
        const originalText = btnCopyDog.innerHTML;
        btnCopyDog.innerHTML = `<i class='bx bx-check'></i> Copied!`;
        setTimeout(() => {
            btnCopyDog.innerHTML = originalText;
        }, 2000);
    });
});

// 2. Joke Generator API
const btnGetJoke = document.getElementById('btn-get-joke');
const jokeSetup = document.getElementById('joke-setup');
const jokePunchline = document.getElementById('joke-punchline');

btnGetJoke.addEventListener('click', async () => {
    try {
        toggleLoading('joke', true);
        const res = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!res.ok) throw new Error('Failed to fetch joke');
        const data = await res.json();
        
        jokeSetup.textContent = data.setup;
        jokeSetup.classList.remove('error-text');
        jokePunchline.textContent = data.punchline;
        
        // Change button text to indicate "Next Joke"
        btnGetJoke.textContent = 'Next Joke';
        
    } catch (err) {
        jokeSetup.textContent = 'Error fetching joke.';
        jokeSetup.classList.add('error-text');
        jokePunchline.textContent = '';
    } finally {
        toggleLoading('joke', false);
    }
});

// 3. Random User Generator API
const btnGetUser = document.getElementById('btn-get-user');
const userImg = document.getElementById('user-img');
const userImgPlaceholder = document.getElementById('user-img-placeholder');
const userName = document.getElementById('user-name');
const userEmail = document.querySelector('#user-email span');
const userCountry = document.querySelector('#user-country span');
const userAge = document.querySelector('#user-age span');

btnGetUser.addEventListener('click', async () => {
    try {
        toggleLoading('user', true);
        const res = await fetch('https://randomuser.me/api/');
        if (!res.ok) throw new Error('Failed to fetch user');
        const data = await res.json();
        const user = data.results[0];
        
        userImg.src = user.picture.large;
        userImg.addEventListener('load', () => {
            userImg.style.display = 'block';
            userImgPlaceholder.style.display = 'none';
        }, {once: true});
        
        userName.textContent = `${user.name.first} ${user.name.last}`;
        userName.classList.remove('error-text');
        userEmail.textContent = user.email;
        userCountry.textContent = user.location.country;
        userAge.textContent = `${user.dob.age} yrs old`;
        
    } catch (err) {
        userName.textContent = 'Error loading user';
        userName.classList.add('error-text');
    } finally {
        toggleLoading('user', false);
    }
});

// 4. JSONPlaceholder API (Posts)
const btnGetPost = document.getElementById('btn-get-post');
const postTitle = document.getElementById('post-title');
const postBody = document.getElementById('post-body');

btnGetPost.addEventListener('click', async () => {
    try {
        toggleLoading('post', true);
        // Random post ID betwen 1 and 100
        const randomId = Math.floor(Math.random() * 100) + 1;
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`);
        if (!res.ok) throw new Error('Failed to fetch post');
        const data = await res.json();
        
        postTitle.textContent = data.title;
        postTitle.classList.remove('error-text');
        postBody.textContent = data.body;
        
    } catch(err) {
        postTitle.textContent = 'Error loading post';
        postTitle.classList.add('error-text');
        postBody.textContent = 'Could not retrieve post data.';
    } finally {
        toggleLoading('post', false);
    }
});
