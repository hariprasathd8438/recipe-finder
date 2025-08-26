async function searchRecipes() {
    const query = document.getElementById('searchInput').value;
    const apiKey = '7e306236a0f748228c594a6f2a41e92b'; // Your API key
  
    const url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&cuisine=Indian&number=10&apiKey=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();
  
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';
  
    if (!data.results || data.results.length === 0) {
      resultsDiv.innerHTML = "<p>recipe not found.sorry!!</p>";
      return;
    }
  
    let shownCount = 0;
  
    for (const recipe of data.results) {
      const detailsUrl = `https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${apiKey}`;
      const detailsRes = await fetch(detailsUrl);
      const detailsData = await detailsRes.json();
  
      // Skip if no ingredients or instructions
      if (
        !detailsData.extendedIngredients ||
        detailsData.extendedIngredients.length === 0 ||
        !detailsData.analyzedInstructions ||
        detailsData.analyzedInstructions.length === 0 ||
        !detailsData.analyzedInstructions[0].steps ||
        detailsData.analyzedInstructions[0].steps.length === 0
      ) {
        continue;
      }
  
      const ingredients = detailsData.extendedIngredients
        .map(ing => `<li>${ing.original}</li>`)
        .join('');
  
      const instructions = detailsData.analyzedInstructions[0].steps
        .map(step => `<li>${step.step}</li>`)
        .join('');
  
      const div = document.createElement('div');
      div.classList.add('recipe');
      div.innerHTML = `
        <h3>${detailsData.title}</h3>
        <img src="${detailsData.image}" alt="${detailsData.title}" />
        <h4>Ingredients:</h4>
        <ul>${ingredients}</ul>
        <h4>Instructions:</h4>
        <ol>${instructions}</ol>
      `;
  
      resultsDiv.appendChild(div);
      shownCount++;
    }
  
    if (shownCount === 0) {
      resultsDiv.innerHTML = "<p> recipe  not found.sorry!!</p>";
    }
  }
  