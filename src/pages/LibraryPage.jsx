import { useState } from 'react'
import { useAuth } from '../context/auth-context'

export default function LibraryPage() {
  const { user } = useAuth()
  const [selectedFloor, setSelectedFloor] = useState(1)
  const [selectedShelf, setSelectedShelf] = useState(null)

  const libraryInfo = {
    name: "KL University Central Library",
    timings: "7:00 AM - 12:00 AM (Midnight)",
    floors: 2,
    totalBooks: 50000,
    totalSeats: 500
  }

  const floors = [
    {
      id: 1,
      name: "First Floor",
      departments: ["Computer Science & Engineering", "Communication Skills", "Mathematics", "Physics"],
      shelves: [
        {
          id: "1A",
          section: "Computer Science & Engineering",
          categories: ["Programming", "Data Structures", "Algorithms", "Database Systems", "Operating Systems"],
          books: [
            { id: 1, title: "Introduction to Algorithms", author: "Thomas H. Cormen", isbn: "978-0262033848", available: 5, total: 10 },
            { id: 2, title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", available: 3, total: 8 },
            { id: 3, title: "Design Patterns", author: "Gang of Four", isbn: "978-0201633610", available: 4, total: 6 },
            { id: 4, title: "Database System Concepts", author: "Abraham Silberschatz", isbn: "978-0073523323", available: 6, total: 10 },
            { id: 5, title: "Operating System Concepts", author: "Abraham Silberschatz", isbn: "978-1118063330", available: 2, total: 8 }
          ]
        },
        {
          id: "1B",
          section: "Communication Skills",
          categories: ["English Grammar", "Business Communication", "Technical Writing", "Public Speaking"],
          books: [
            { id: 6, title: "English Grammar in Use", author: "Raymond Murphy", isbn: "978-1108457651", available: 8, total: 15 },
            { id: 7, title: "Business Communication Today", author: "Courtland L. Bovee", isbn: "978-0134562186", available: 5, total: 10 },
            { id: 8, title: "Technical Writing", author: "John M. Lannon", isbn: "978-0134586434", available: 7, total: 12 },
            { id: 9, title: "The Art of Public Speaking", author: "Stephen Lucas", isbn: "978-1259924606", available: 4, total: 8 }
          ]
        },
        {
          id: "1C",
          section: "Mathematics",
          categories: ["Calculus", "Linear Algebra", "Discrete Mathematics", "Statistics"],
          books: [
            { id: 10, title: "Calculus", author: "James Stewart", isbn: "978-1285740621", available: 6, total: 12 },
            { id: 11, title: "Linear Algebra", author: "Gilbert Strang", isbn: "978-0980232714", available: 5, total: 10 },
            { id: 12, title: "Discrete Mathematics", author: "Kenneth Rosen", isbn: "978-0073383095", available: 7, total: 15 }
          ]
        },
        {
          id: "1D",
          section: "Physics",
          categories: ["Classical Mechanics", "Quantum Physics", "Thermodynamics"],
          books: [
            { id: 13, title: "University Physics", author: "Hugh D. Young", isbn: "978-0321973610", available: 4, total: 10 },
            { id: 14, title: "Introduction to Quantum Mechanics", author: "David J. Griffiths", isbn: "978-1107189638", available: 3, total: 8 }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Second Floor",
      departments: ["Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Reference Books"],
      shelves: [
        {
          id: "2A",
          section: "Electronics & Communication",
          categories: ["Digital Electronics", "Signal Processing", "Communication Systems", "VLSI Design"],
          books: [
            { id: 15, title: "Digital Design", author: "M. Morris Mano", isbn: "978-0132774208", available: 5, total: 12 },
            { id: 16, title: "Signals and Systems", author: "Alan V. Oppenheim", isbn: "978-0138147570", available: 4, total: 10 },
            { id: 17, title: "Communication Systems", author: "Simon Haykin", isbn: "978-0471697909", available: 6, total: 10 },
            { id: 18, title: "CMOS VLSI Design", author: "Neil Weste", isbn: "978-0321547743", available: 3, total: 8 }
          ]
        },
        {
          id: "2B",
          section: "Mechanical Engineering",
          categories: ["Thermodynamics", "Fluid Mechanics", "Machine Design", "Manufacturing"],
          books: [
            { id: 19, title: "Engineering Thermodynamics", author: "P.K. Nag", isbn: "978-0070151314", available: 7, total: 15 },
            { id: 20, title: "Fluid Mechanics", author: "Frank M. White", isbn: "978-0073398273", available: 5, total: 12 },
            { id: 21, title: "Machine Design", author: "R.S. Khurmi", isbn: "978-8121925372", available: 6, total: 10 }
          ]
        },
        {
          id: "2C",
          section: "Civil Engineering",
          categories: ["Structural Analysis", "Concrete Technology", "Surveying", "Geotechnical Engineering"],
          books: [
            { id: 22, title: "Structural Analysis", author: "R.C. Hibbeler", isbn: "978-0134382593", available: 4, total: 10 },
            { id: 23, title: "Concrete Technology", author: "M.S. Shetty", isbn: "978-8121900034", available: 8, total: 15 },
            { id: 24, title: "Surveying", author: "B.C. Punmia", isbn: "978-8131808047", available: 5, total: 12 }
          ]
        },
        {
          id: "2D",
          section: "Reference Books",
          categories: ["Encyclopedias", "Dictionaries", "Handbooks", "Standards"],
          books: [
            { id: 25, title: "Engineering Handbook", author: "Various", isbn: "978-0071362160", available: 2, total: 5 },
            { id: 26, title: "Oxford English Dictionary", author: "Oxford", isbn: "978-0198611868", available: 3, total: 5 },
            { id: 27, title: "IEEE Standards Collection", author: "IEEE", isbn: "978-0738154329", available: 1, total: 3 }
          ]
        }
      ]
    }
  ]

  const currentFloor = floors.find(f => f.id === selectedFloor)
  const currentShelf = selectedShelf ? currentFloor?.shelves.find(s => s.id === selectedShelf) : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Library Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">📚 {libraryInfo.name}</h1>
              <p className="text-gray-600 text-lg">Welcome, {user?.name}</p>
            </div>
            <div className="text-right">
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg inline-block">
                <p className="text-sm font-medium">Library Timings</p>
                <p className="text-lg font-bold">{libraryInfo.timings}</p>
              </div>
            </div>
          </div>

          {/* Library Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">{libraryInfo.floors}</p>
              <p className="text-sm text-gray-600">Floors</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">{libraryInfo.totalBooks.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Books</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-green-600">{libraryInfo.totalSeats}</p>
              <p className="text-sm text-gray-600">Seats</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">17</p>
              <p className="text-sm text-gray-600">Hours Open</p>
            </div>
          </div>
        </div>

        {/* Floor Selection */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Select Floor</h2>
          <div className="grid grid-cols-2 gap-4">
            {floors.map((floor) => (
              <button
                key={floor.id}
                onClick={() => {
                  setSelectedFloor(floor.id)
                  setSelectedShelf(null)
                }}
                className={`p-6 rounded-xl border-2 transition-all ${
                  selectedFloor === floor.id
                    ? 'border-blue-500 bg-blue-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="text-center">
                  <p className="text-4xl mb-2">🏢</p>
                  <p className="text-xl font-bold text-gray-900">{floor.name}</p>
                  <p className="text-sm text-gray-600 mt-2">Departments:</p>
                  <div className="flex flex-wrap gap-1 justify-center mt-2">
                    {floor.departments.map((dept, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Shelves Display */}
        {currentFloor && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {currentFloor.name} - Shelves & Sections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentFloor.shelves.map((shelf) => (
                <button
                  key={shelf.id}
                  onClick={() => setSelectedShelf(shelf.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedShelf === shelf.id
                      ? 'border-purple-500 bg-purple-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-purple-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-purple-600">📖</span>
                    <span className="text-sm font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded">
                      Shelf {shelf.id}
                    </span>
                  </div>
                  <p className="font-bold text-gray-900 mb-2">{shelf.section}</p>
                  <div className="flex flex-wrap gap-1">
                    {shelf.categories.slice(0, 2).map((cat, idx) => (
                      <span key={idx} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {cat}
                      </span>
                    ))}
                    {shelf.categories.length > 2 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        +{shelf.categories.length - 2} more
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{shelf.books.length} books available</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Books Display */}
        {currentShelf && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Shelf {currentShelf.id} - {currentShelf.section}
                </h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentShelf.categories.map((cat, idx) => (
                    <span key={idx} className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setSelectedShelf(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <span className="text-2xl">×</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book Title</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Author</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">ISBN</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentShelf.books.map((book) => (
                    <tr key={book.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <p className="font-semibold text-gray-900">{book.title}</p>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">{book.author}</td>
                      <td className="px-4 py-4 text-sm font-mono text-gray-600">{book.isbn}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            book.available > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {book.available} / {book.total}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          disabled={book.available === 0}
                          className={`px-3 py-1 rounded text-xs font-medium ${
                            book.available > 0
                              ? 'bg-blue-600 hover:bg-blue-700 text-white'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {book.available > 0 ? 'Issue Book' : 'Not Available'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
