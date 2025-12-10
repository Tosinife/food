export async function fetchIngredientImage(name) {
  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      name
    )}&prop=pageimages&format=json&pithumbsize=600&origin=*`;

    const response = await fetch(url);
    const data = await response.json();

    const pages = data.query.pages;
    const pageId = Object.keys(pages)[0];

    if (pages[pageId].thumbnail) {
      return pages[pageId].thumbnail.source;
    }

    return null; // no image found
  } catch (err) {
    console.error("Error fetching image:", err);
    return null;
  }
}
