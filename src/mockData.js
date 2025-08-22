
const studentPhoto = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-EYuexrAtlbEJQlQrfCdFTvCoHJKRVDZQNg&s' 
const teacherPhoto = 'https://i.pinimg.com/736x/11/f9/b5/11f9b55a05f2820b6359fbe9b638b081.jpg'
const parentPhoto = 'https://motherspet.com/blogs/wp-content/uploads/2025/04/Role-of-a-Parent-in-the-Childs-Education.jpg'
const adminPhoto = 'https://i.pinimg.com/736x/a0/92/66/a0926631d4e9a20d3336d77d9edcd811.jpg'

const mockData = {
  student: {
    name: 'Balaji',
    grade: 'Grade 10 - Section B',
    photo: studentPhoto,
    tags: ['Scholarship', 'Basketball', 'Science Club'],
    contact: { email: 'ananya.rao@example.com', phone: '+91 98765 43210', address: 'Hyderabad, Telangana' },
    sectionTitle: 'Student Details',
    sectionSubtitle: 'Academic performance and activities',
    sections: [
      {
        title: 'Academics',
        items: [
          { label: 'Roll No', value: '10B-23' },
          { label: 'GPA', value: '9.2 / 10' },
          { label: 'Favorite Subjects', value: ['Mathematics', 'Physics'] },
          { label: 'Attendance', value: '96%' }
        ]
      },
      {
        title: 'Activities',
        items: [
          { label: 'Clubs', value: ['Science Club', 'Robotics'] },
          { label: 'Sports', value: ['Basketball'] }
        ]
      }
    ]
  },
  parent: {
    name: 'Ravi Kumar',
    title: 'Parent / Guardian',
    photo: parentPhoto,
    tags: ['PTA Member'],
    contact: { email: 'ravi.kumar@example.com', phone: '+91 90123 45678', address: 'Vijayawada, AP' },
    sectionTitle: 'Parent Details',
    sectionSubtitle: 'Children and engagement',
    sections: [
      {
        title: 'Children',
        items: [
          { label: 'Child 1', value: 'Ananya Rao (Grade 10 - B)' },
          { label: 'Child 2', value: 'Arjun Rao (Grade 6 - A)' }
        ]
      },
      {
        title: 'Engagement',
        items: [
          { label: 'PTA Role', value: 'Executive Member' },
          { label: 'Preferred Contact Time', value: '6 PM - 9 PM' }
        ]
      }
    ]
  },
  teacher: {
    name: 'Meera Iyer',
    position: 'Physics Teacher',
    photo: teacherPhoto,
    tags: ['HoD', 'CBSE'],
    contact: { email: 'meera.iyer@example.com', phone: '+91 99887 76655', address: 'Bengaluru, KA' },
    sectionTitle: 'Teacher Details',
    sectionSubtitle: 'Subjects, schedule and classes',
    sections: [
      {
        title: 'Subjects',
        items: [
          { label: 'Primary', value: ['Physics'] },
          { label: 'Secondary', value: ['Mathematics'] }
        ]
      },
      {
        title: 'Schedule',
        items: [
          { label: 'Classes', value: ['8A', '9B', '10B'] },
          { label: 'Office Hours', value: 'Mon-Thu 3:30–5:00 PM' }
        ]
      }
    ]
  },
  admin: {
    name: 'S. Narasimha',
    position: 'School Administrator',
    photo: adminPhoto,
    tags: ['Compliance', 'Operations'],
    contact: { email: 'narasimha.admin@example.com', phone: '+91 91234 56789', address: 'Guntur, AP' },
    sectionTitle: 'Admin Details',
    sectionSubtitle: 'School operations and metrics',
    sections: [
      {
        title: 'School',
        items: [
          { label: 'Name', value: 'Sri Vidya Public School' },
          { label: 'Board', value: 'CBSE' },
          { label: 'Strength', value: '1,250' },
          { label: 'Buses', value: '18' }
        ]
      },
      {
        title: 'Key Contacts',
        items: [
          { label: 'Principal', value: 'R. Lakshmi' },
          { label: 'Emergency', value: '+91 100' }
        ]
      }
    ]
  }
}

export default mockData
