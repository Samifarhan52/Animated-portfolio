from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    # Content data: Real details for your projects, ensuring no empty demos.
    projects = [
        {
            "id": "project1",
            "title": "Bike Rentals BCA Final Year Project",
            "year": "2024",
            "role": "Lead Developer (Academic)",
            "description": "Developed a full-stack booking engine. Implemented user authentication, dynamic availability calendar, and payment gateway integration.",
            "tech": "Python, Flask, SQLite, JavaScript, Bootstrap"
        },
        {
            "id": "project2",
            "title": "Freelance Pet Shop Website",
            "year": "2025",
            "role": "Full-Stack Freelancer",
            "description": "Built a responsive e-commerce solution from scratch. Features customized inventory management for the owner and a streamlined checkout flow.",
            "tech": "React.js, Node.js, MongoDB, Stripe API"
        },
        {
            "id": "project3",
            "title": "Agri Link Hub",
            "year": "Current (Prototype)",
            "role": "Project Architect",
            "description": "A platform connecting local farmers directly with markets. Designed the core matching algorithm and database schema.",
            "tech": "Python, Flask, PostgreSQL, Leaflet.js (Mapping)"
        },
        {
            "id": "project4",
            "title": "Welift & Sapna Home Needs",
            "year": "2023 - Current",
            "role": "Technical Consultant",
            "description": "Provided optimized web solutions: Welift (logistics optimization) and Sapna Home Needs (local retail inventory management).",
            "tech": "Webflow, Custom JS, Inventory Management Systems"
        }
    ]
    return render_template('index.html', projects=projects)

if __name__ == '__main__':
    # '0.0.0.0' makes it accessible on your local network
    app.run(debug=True, host='0.0.0.0', port=5000)