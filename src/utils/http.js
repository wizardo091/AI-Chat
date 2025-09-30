// Function to fetch data from the list endpoint
function fetchListData(listEndpointUrl) {
  fetch(listEndpointUrl)
    .then((response) => {
      // Check if the response is OK (status code 200)
      if (!response.ok) {
        throw new Error("Network response was not ok: " + response.statusText);
      }
      return response.json(); // Parse JSON data from the response
    })
    .then((data) => {
      console.log("Data retrieved:", data); // Handle the data
    })
    .catch((error) => {
      console.error("Fetching error:", error); // Handle any errors
    });
}

/**
 * Makes an HTTP command with an access token in the Authorization header.
 *
 * @param {string} url - The URL to make the command to.
 * @param {Object} [data=null] - The data to be sent with the command. Pass `null` for GET requests.
 * @param {string} token - The access token for authorization.
 * @param {string} [method='GET'] - The HTTP method to use (e.g., 'GET', 'POST').
 * @returns {Promise<Response>} - The response from the fetch call.
 */
async function makeAuthorizedRequest(url, token, data = null, method = "GET") {
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    // enctype: "multipart/form-data",
  };

  const config = {
    method: method,
    headers: headers,
    body: data ? JSON.stringify(data) : null,
  };
  try {
    const response = await fetch(url, config);
    return response;
  } catch (error) {
    console.error("Error making authorized command:", error);
  }
}

async function makeRequest(url, data = null, method = "GET") {
  const headers = {
    "Content-Type": "application/json",
  };

  const config = {
    method: method,
    headers: headers,
    body: data ? JSON.stringify(data) : null,
  };
  try {
    const response = await fetch(url, config);
    return response;
  } catch (error) {
    console.error("Error making authorized command:", error);
  }
}
