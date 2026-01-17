import express from 'express'
import {getAllEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee} from '../controllers/employee.js'
import {} from 'dotenv/config'

const router =express.Router()

// To causes Express 5’s automatic method expansion and as a result the route parser chokes.
// **Note** This style breaks in Express 5. Workaround: using Express 4
router.route('/api/employees')
    .get(getAllEmployees)
    // we can now accept post request from this route
    .post(createEmployee)

// Tried registering a single method handler directly in the router's stack  (no Route object created and no other methods created ) , to no avail.
// router.get('/api/employees',getAllEmployees)
// router.post('/api/employees',createEmployee)


router.route('/api/employees/:id')
    .get(getEmployee)
    .patch(updateEmployee)
    .delete(deleteEmployee)

//router.delete('/api/employees/:id', deleteEmployee)
// router.get('/api/employees/:id', getEmployee)
// router.patch('/api/employees/:id', updateEmployee)


// router.route('/')
//     .get(() => {console.log('Get all employees')})
//     .post(() => {console.log('Create new employee')})

// router.route('/:id')
//     .get(() => {console.log('Get a single employee')})
//     .patch(() => {console.log('Update an employee')})
//     .delete(() => {console.log('Delete an employee')})


export default router

