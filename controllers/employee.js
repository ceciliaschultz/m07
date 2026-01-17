// The employee controller

import Employee from '../models/Employee.js'

const getAllEmployees = async (req, res) => {
    let func = 'getAllEmployees()'
    console.log(`*** In ${func}..`)
    try {
        //console.log('** in getAllEmployees()..')
        const employees = await Employee.find({})
        res.status(200).json({employees, count:employees.length})
        //res.send('Get all employees')
    } catch(err) {
        res.status(500).json({msg: err})
    }

}

// const getEmployee = (req, res) => {
//     res.send('Get a single employee')
// }
const getEmployee = async (req, res) => {
    let func = 'getEmployee()'
    console.log(`*** In ${func}..`)
    try {
        let {id:employeeId} = req.params
        const employee = await Employee.findOne({ _id: employeeId })
        if (!employee) {
            return res.status(404).json({ msg: `No employee with ID ${employeeId} found.` })
        }
        console.log('name ',employee.name)
        console.log('isEmployed? ', employee.currentlyEmployed)
        res.status(200).json({ employee })
    } catch (err) {
        res.status(500).json({ msg: err })
    }
}



// // create employee- using the mongoose model
const createEmployee =  async (req, res) => {
    let func = 'createEmployee()'
    console.log(`*** In ${func}..`)
    try {
        console.log(`1 req.body= ${req.body}`)
        let _body = JSON.stringify(req.body)
        console.log(`2 rec.body= ${_body}`)

        const employee = await Employee.create(req.body)
        console.log(`employee from rec.body= ${employee}`)
        //res.status(201).json({msg:'employee added successfully'}) 
        res.status(201).json({employee}) // send status code, and send back employee?

    } catch (err) {
        console.log(`### exception caught in ${func}: ${err}`)
        res.status(500).json({msg:err})
    }


}

const updateEmployee = async (req, res) => {
    let func = 'updateEmployee()'
    console.log(`*** In ${func}..`)
    try {
        let {id:employeeId} = req.params
        const employee = await Employee.findOneAndUpdate({ _id: employeeId }, req.body, {
            new: true,
            runValidators: true
        })
        if (!employee) {
            return res.status(404).json({ msg: `No employee with id ${employeeId} found.` })
        }
        res.status(200).json({ msg: 'Successfully updated employee' })
        // res.send('Update an existing employee')
    } catch (err) {
        res.status(500).json({ msg: err })
    }
}

const deleteEmployee = async (req, res) => {
    try {
        let {id:employeeId} = req.params
        const employee = await Employee.findOneAndDelete({ _id: employeeId })
        if (!employee) {
            return res.status(404).json({ msg: `No employee with ID ${employeeId} found.` })
        }
        res.status(200).json({ msg: 'Employee successfully deleted' })
    } catch (err) {
        res.status(500).json({ msg: err })
    }    
}


// export our functions
export {
    getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
}