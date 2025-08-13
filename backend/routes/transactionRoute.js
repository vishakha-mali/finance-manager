const express = require('express')
//router object
const router = express.Router()
const {getAllTransactions,addTransactionController,deleteTransactionController,editTransaction} = require('../controllers/transactionController')

//POST method for add transaction
router.post('/add-transaction',addTransactionController)

//GET method for get transaction
router.post('/edit-transaction/:id',editTransaction)

//DELETE method for delete transaction
router.delete('/delete-transaction/:id',deleteTransactionController)

//GET method for get transaction by id
router.post('/get-transaction/:id',getAllTransactions)

module.exports = router