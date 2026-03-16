
  # Skincare AI Website Redesign

  This is a code bundle for Skincare AI Website Redesign. The original project is available at https://www.figma.com/design/2VWcTqEajTAAiRgg0n0XRT/Skincare-AI-Website-Redesign.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

> ⚠️ **Backend required:** the UI talks to a Flask API on port 5000 by default. Make sure the backend is running
> (or set `VITE_API_URL` in `.env` to the correct address) or login/register requests will fail with
> "Failed to fetch". For example:
>
> ```bash
> cd ../backend
> python -m venv venv
> . venv/Scripts/activate      # Windows
> pip install -r requirements.txt
> flask run --port 5000
> ```


  