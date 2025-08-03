let next = document.querySelector('.next')
let prev = document.querySelector('.prev')
next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})
prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1])
})
document.addEventListener('DOMContentLoaded', () => {
    const courses = [
        { name: 'RS-CIT', description: 'Rajasthan State Certificate in Information Technology' },
        { name: 'Tally', description: 'Accounting and Inventory Management Software' },
        { name: 'Basic Computer Skills', description: 'Fundamentals of Computer Usage' },
        { name: 'Stenography', description: 'Short-hand Typing Techniques' },
        { name: 'Hindi Typing', description: 'Typing in Hindi Language' },
        { name: 'English Typing', description: 'Typing in English Language' }
    ];

    const courseList = document.querySelector('course-list');
    courses.forEach(course => {
        const courseItem = document.createElement('div');
        courseItem.classList.add('course-item');
        courseItem.innerHTML = `
            <h3>${course.name}</h3>
            <p>${course.description}</p>
        `;
        courseList.appendChild(courseItem);
    });
});
