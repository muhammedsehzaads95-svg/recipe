# Recipe API
This is a simple Recipe API built with Node.js and Express. It allows users to create, read, update, and delete recipes.
## Features
- Create a new recipe
- Retrieve all recipes
- Retrieve a single recipe by ID
- Update a recipe by ID
- Delete a recipe by ID
## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/recipe_api.git
    cd recipe_api
    ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
The server will run on `http://localhost:3000`.
## API Endpoints     
- `POST /recipes` - Create a new recipe
- `GET /recipes` - Retrieve all recipes
- `GET /recipes/:id` - Retrieve a single recipe by ID
- `PUT /recipes/:id` - Update a recipe by ID
- `DELETE /recipes/:id` - Delete a recipe by ID
## Example Recipe Object
```json
{
  "id": 1,
  "name": "Spaghetti Bolognese",
  "ingredients": [
    "200g spaghetti",
    "100g minced beef",
    "1 onion",
    "2 cloves garlic",
    "400g canned tomatoes",
    "Salt",
    "Pepper"
  ],
  "instructions": "Cook spaghetti according to package instructions. In a separate pan, sauté onions and garlic, add minced beef and cook until browned. Add canned tomatoes and simmer for 20 minutes. Season with salt and pepper. Serve sauce over spaghetti."
}
```
## License
This project is licensed under the MIT License.
## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug
    fixes.  
## Contact
For any questions or inquiries, please contact [your email address].
