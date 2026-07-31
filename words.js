const paragraphs = {

easy: [

`The quick brown fox jumps over the lazy dog. Typing every day helps improve your speed and accuracy. Practice regularly without looking at the keyboard. Stay relaxed and focus on typing each word correctly. Consistent practice is the key to becoming a faster and more confident typist.`,

`Learning to type is an important skill for students and professionals. A good typing speed saves time while writing assignments, reports, emails, and documents. The more you practice, the more comfortable and accurate your typing becomes with every session.`,

`Reading carefully before typing can reduce mistakes and improve your overall accuracy. Good posture, proper finger placement, and regular practice are essential habits for developing excellent typing skills over time.`

],

medium: [

`Web development combines creativity and logical thinking to build interactive websites and web applications. HTML provides the structure, CSS makes the design attractive, and JavaScript adds dynamic functionality. Regular practice and real projects help developers improve their programming skills and solve real-world problems efficiently.`,

`Technology has transformed education, healthcare, business, and communication across the world. Students can now learn online, collaborate with others, and access unlimited resources through the internet. Learning modern technologies opens the door to exciting career opportunities in software development and engineering.`,

`Typing speed tests are useful tools for measuring typing performance. They calculate words per minute, typing accuracy, character count, and mistakes in real time. By practicing consistently, users can increase both speed and confidence while reducing typing errors.`

],

hard: [

`Artificial intelligence, machine learning, cloud computing, cybersecurity, and data science are transforming industries around the world. Organizations use these technologies to automate repetitive tasks, analyze massive datasets, improve customer experiences, and make informed business decisions. Software engineers continuously learn new tools and frameworks to stay competitive in the rapidly evolving technology industry.`,

`Modern software engineering involves careful planning, requirement analysis, system design, coding, testing, debugging, deployment, and maintenance. Developers work collaboratively using version control systems such as Git and GitHub to ensure code quality, efficient teamwork, and successful project delivery within deadlines.`,

`Success in programming requires patience, curiosity, logical thinking, and consistent practice. Every project presents new challenges that improve problem-solving skills and technical knowledge. Developers who continuously learn, experiment, and build practical applications become more confident and prepared for professional software development careers.`

]

};
let random = Math.floor(Math.random() * paragraphs[level].length);
paragraph.innerText = paragraphs[level][random];
async function loadParagraph() {
    const response = await fetch("https://api.quotable.io/random?minLength=200&maxLength=350");
    const data = await response.json();
    paragraph.innerText = data.content;
}