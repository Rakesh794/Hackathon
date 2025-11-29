import { createContext, useContext, useState, useEffect, useReducer } from "react"

const AuthContext = createContext(undefined)

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_USER':
      return { ...state, user: action.payload, isLoading: false }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'LOGOUT':
      return { ...state, user: null, error: null, isLoading: false }
    default:
      return state
  }
}

const initialState = {
  user: null,
  isLoading: true,
  error: null
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)
  const [preferences, setPreferences] = useState({
    theme: 'dark',
    notifications: true,
    language: 'en'
  })

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    const savedPreferences = localStorage.getItem("userPreferences")
    
    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) })
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
    
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences))
    }
  }, [])

  const login = async (username, password, role) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'CLEAR_ERROR' })
      
      const serverUrls = [
        'http://localhost:3001/user',
        'http://localhost:3000/user', 
        'http://localhost:5000/user'
      ]
      
      let users = null
      let serverConnected = false
      
      for (const url of serverUrls) {
        try {
          const response = await fetch(url)
          
          if (response.ok) {
            users = await response.json()
            serverConnected = true
            break
          }
        } catch (err) {
          continue
        }
      }
      
      if (!serverConnected) {
        users = [
          { 
            id: 1, 
            username: "2400032966@kluniversity.in", 
            password: "KL2400608",
            name: "Bollu Rakesh kumar yadav",
            cgpa: 9.2,
            totalCgpa: 10,
            courses: ["AIML", "Java", "Front-End", "English"],
            section: "A"
          },
          { 
            id: 2, 
            username: "2400031909@kluniversity.in", 
            password: "KL2400404",
            name: "Virat",
            cgpa: 9.0,
            totalCgpa: 10,
            courses: ["AIML", "Java", "Front-End", "English"],
            section: "B"
          },
          { 
            id: 3, 
            username: "8978", 
            password: "12345",
            name: "Admin User",
            role: "admin",
            department: "Administration",
            designation: "System Administrator"
          },
          { 
            id: 4, 
            username: "2345", 
            password: "90909",
            name: "Faculty Demo",
            role: "faculty",
            department: "Computer Science",
            designation: "Assistant Professor",
            courses: ["AIML", "Java", "Front-End", "Maths", "Networks"]
          },
          { id: 5, username: "student@example.com", password: "password", name: "Demo Student", cgpa: 8.5, totalCgpa: 10 },
          { id: 6, username: "faculty@example.com", password: "password", name: "Demo Faculty", cgpa: 0, totalCgpa: 10 },
          { id: 7, username: "admin@example.com", password: "password", name: "Demo Admin", cgpa: 0, totalCgpa: 10 }
        ]
      }
      
      const user = users.find(u => u.username === username && u.password === password)
      
      if (user) {
        const userData = {
          id: user.id.toString(),
          name: user.name || `User ${user.id}`,
          email: user.username,
          username: user.username,
          role: role,
          avatar: "/placeholder-user.jpg"
        }
        
        if (role === 'admin') {
          userData.department = user.department || "Administration"
          userData.designation = user.designation || "Administrator"
          userData.permissions = ["all"]
          userData.registeredCourses = []
        } else if (role === 'faculty') {
          userData.department = user.department || "Computer Science"
          userData.designation = user.designation || "Faculty Member"
          userData.courses = user.courses || ["AIML", "Java", "Front-End", "Maths", "Networks"]
          userData.registeredCourses = []
        } else {
          // Student
          userData.department = user.department || "Computer Science"
          userData.enrollmentNumber = `CS${user.id.toString().padStart(7, '0')}`
          userData.registeredCourses = user.courses || ["AIML", "Java", "Front-End", "Maths"]
          userData.courses = user.courses || ["AIML", "Java", "Front-End", "Maths"]
          userData.gpa = user.cgpa || 8.5
          userData.cgpa = user.cgpa || 8.5
          userData.totalCgpa = user.totalCgpa || 10
          userData.section = user.section || "A"
          userData.semester = "Fall 2024"
        }
        
        dispatch({ type: 'SET_USER', payload: userData })
        localStorage.setItem("user", JSON.stringify(userData))
      } else {
        throw new Error("Invalid username or password")
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
      throw error
    }
  }

  const updateProfile = (updates) => {
    const updatedUser = { ...state.user, ...updates }
    dispatch({ type: 'UPDATE_USER', payload: updates })
    localStorage.setItem("user", JSON.stringify(updatedUser))
  }

  const updatePreferences = (newPreferences) => {
    const updated = { ...preferences, ...newPreferences }
    setPreferences(updated)
    localStorage.setItem("userPreferences", JSON.stringify(updated))
  }

  const registerCourse = (courseId) => {
    if (state.user && !state.user.registeredCourses?.includes(courseId)) {
      const updatedCourses = [...(state.user.registeredCourses || []), courseId]
      updateProfile({ registeredCourses: updatedCourses })
    }
  }

  const unregisterCourse = (courseId) => {
    if (state.user) {
      const updatedCourses = (state.user.registeredCourses || []).filter((id) => id !== courseId)
      updateProfile({ registeredCourses: updatedCourses })
    }
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem("user")
    localStorage.removeItem("userPreferences")
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value = {
    ...state,
    preferences,
    login,
    logout,
    updateProfile,
    updatePreferences,
    registerCourse,
    unregisterCourse,
    clearError
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
