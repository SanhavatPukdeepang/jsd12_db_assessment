// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:
// หาคำสั่งซื้อทั้งหมดที่พนักงานชื่อ Jane Doe เป็นคนทำ 
// ใช้ข้อมูลจาก collection orders อาจอ้างอิง staff 
// จากนั้นจะกรองเฉพาะของ Jane Doe และแสดงแค่ order_date กับ total_price 

use("chrome-burger-db");

db.orders.aggregate([
  {
    $lookup: {
      from: "staff",
      localField: "staff_id",
      foreignField: "staff_id",
      as: "staff_info"
    }
  },
  {
    $unwind: "$staff_info"
  },
  {
    $match: {
      "staff_info.first_name": "Jane",
      "staff_info.last_name": "Doe"
    }
  },
  {
    $project: {
      _id: 0,
      order_date: 1,
      total_price: 1
    }
  }
]);

