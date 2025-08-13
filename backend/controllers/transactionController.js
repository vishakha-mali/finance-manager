const TransactionModel = require('../models/transactionModel')

const getAllTransactions = async (req, res) => {
    try {
        const { frequency, selectedDate, type } = req.body;
        const transactions = await TransactionModel.find({
        ...(frequency !== "custom"
            ? {
                date: {
                $gt: moment().subtract(Number(frequency), "d").toDate(),
                },
            }
            : {
                date: {
                $gte: selectedDate[0],
                $lte: selectedDate[1],
                },
            }),
        userid: req.body.userid,
        ...(type !== "all" && { type }),
        });
        res.status(200).json(transactions);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
}

const addTransactionController = async (req, res) => {
    try {
        // const newTransaction = new transactionModel(req.body);
        const newTransaction = new TransactionModel(req.body);
        console.log("req.body", req.body);
        await newTransaction.save();
        res.status(201).json(newTransaction);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
    }


const deleteTransactionController = async (req, res) => {
    try {
        await TransactionModel.findOneAndDelete({ _id: req.body.transactionId });
        res.status(200).send("Transaction Deleted!");
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
}

const editTransaction = async (req, res) => {
    try {
    await TransactionModel.findOneAndUpdate(
        { _id: req.body.transactionId },
        req.body.payload
    );
    res.status(200).send("Edit SUccessfully");
    } catch (error) {
    console.log(error);
    res.status(500).json(error);
    }
};


module.exports = { getAllTransactions, addTransactionController, deleteTransactionController, editTransaction }