import { useState, useEffect, useCallback } from 'react'

// Custom hook for API calls with loading and error states
export function useApi(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Simulate API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data based on URL
      let mockData = null
      if (url.includes('/courses')) {
        mockData = [
          { id: 1, name: 'Data Structures', code: 'CS201', credits: 3, instructor: 'Dr. Smith' },
          { id: 2, name: 'Database Systems', code: 'CS202', credits: 4, instructor: 'Dr. Johnson' },
          { id: 3, name: 'Web Development', code: 'CS203', credits: 3, instructor: 'Dr. Williams' },
          { id: 4, name: 'Artificial Intelligence & Machine Learning', code: 'CS301', credits: 4, instructor: 'Dr. Anderson' },
          { id: 5, name: 'English Communication', code: 'EN101', credits: 2, instructor: 'Prof. Thompson' },
          { id: 6, name: 'Software Engineering', code: 'CS204', credits: 3, instructor: 'Dr. Wilson' },
          { id: 7, name: 'Computer Networks', code: 'CS205', credits: 3, instructor: 'Dr. Martinez' },
        ]
      } else if (url.includes('/students')) {
        mockData = [
          { id: 1, name: 'Alex Johnson', email: 'alex@example.com', enrollmentNumber: 'CS2024001', department: 'Computer Science', gpa: 3.8 },
          { id: 2, name: 'Sarah Davis', email: 'sarah@example.com', enrollmentNumber: 'CS2024002', department: 'Computer Science', gpa: 3.6 },
          { id: 3, name: 'Mike Wilson', email: 'mike@example.com', enrollmentNumber: 'CS2024003', department: 'Mathematics', gpa: 3.9 },
          { id: 4, name: 'Emily Chen', email: 'emily@example.com', enrollmentNumber: 'CS2024004', department: 'Physics', gpa: 3.7 },
          { id: 5, name: 'David Brown', email: 'david@example.com', enrollmentNumber: 'CS2024005', department: 'Chemistry', gpa: 3.5 },
          { id: 6, name: 'Lisa Garcia', email: 'lisa@example.com', enrollmentNumber: 'CS2024006', department: 'Computer Science', gpa: 3.4 },
        ]
      } else if (url.includes('/attendance')) {
        mockData = [
          { id: 1, course: 'Data Structures', date: '2024-11-01', status: 'Present' },
          { id: 2, course: 'Database Systems', date: '2024-11-01', status: 'Absent' },
          { id: 3, course: 'Web Development', date: '2024-11-01', status: 'Present' },
          { id: 4, course: 'Artificial Intelligence & Machine Learning', date: '2024-11-01', status: 'Present' },
          { id: 5, course: 'English Communication', date: '2024-11-01', status: 'Present' },
          { id: 6, course: 'Software Engineering', date: '2024-11-01', status: 'Absent' },
          { id: 7, course: 'Computer Networks', date: '2024-11-01', status: 'Present' },
        ]
      } else if (url.includes('/grades')) {
        mockData = [
          { id: 1, course: 'Data Structures', assignment: 'Midterm', grade: 'A', points: 95 },
          { id: 2, course: 'Database Systems', assignment: 'Project 1', grade: 'B+', points: 87 },
          { id: 3, course: 'Web Development', assignment: 'Quiz 1', grade: 'A-', points: 92 },
          { id: 4, course: 'Artificial Intelligence & Machine Learning', assignment: 'ML Project', grade: 'A+', points: 98 },
          { id: 5, course: 'English Communication', assignment: 'Essay Writing', grade: 'B+', points: 88 },
          { id: 6, course: 'Software Engineering', assignment: 'System Design', grade: 'A', points: 94 },
          { id: 7, course: 'Computer Networks', assignment: 'Network Lab', grade: 'B', points: 85 },
        ]
      }
      
      setData(mockData)
    } catch (err) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const refetch = useCallback(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch }
}

// Custom hook for form handling
export function useForm(initialValues, validationRules = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }, [errors])

  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }))
    
    // Validate field on blur
    if (validationRules[name]) {
      const error = validationRules[name](values[name])
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }, [values, validationRules])

  const validate = useCallback(() => {
    const newErrors = {}
    Object.keys(validationRules).forEach(field => {
      const error = validationRules[field](values[field])
      if (error) newErrors[field] = error
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [values, validationRules])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
    isValid: Object.keys(errors).length === 0
  }
}

// Custom hook for local storage
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  }, [key, initialValue])

  return [storedValue, setValue, removeValue]
}