# TeamFlow – Manual Test Cases

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | TeamFlow |
| Testing Type | Manual Testing |
| Test Area | Task Management |
| Test Environment | Web Application |
| Test Status | Completed |

---

## 2. Edit Task – Test Cases

### TC-EDIT-001: Verify User Can Edit Task Title

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Edit button on an existing task.
3. Change the task title.
4. Click Save.

**Expected Result:**
The task title should be updated successfully and displayed in the task list.

**Actual Result:**
The task title was updated successfully.

**Status:** Passed

---

### TC-EDIT-002: Verify User Can Update Task Priority

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Edit button on an existing task.
3. Change the task priority to High.
4. Click Save.

**Expected Result:**
The task priority should be updated to High and displayed correctly.

**Actual Result:**
The task priority was updated to High successfully.

**Status:** Passed

---

### TC-EDIT-003: Verify User Can Cancel Task Editing

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Edit button on an existing task.
3. Modify the task title.
4. Close the editing form without saving.

**Expected Result:**
The editing operation should be canceled, and the original task information should remain unchanged.

**Actual Result:**
The original task information remained unchanged after canceling the editing operation.

**Status:** Passed

---

## 3. Delete Task – Test Cases

### TC-DELETE-001: Verify User Can Delete a Task

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Delete button on an existing task.
3. Confirm the deletion.

**Expected Result:**
A confirmation message should appear. After confirmation, the task should be deleted and removed from the task list.

**Actual Result:**
The task was deleted successfully after confirmation.

**Status:** Passed

---

### TC-DELETE-002: Verify User Can Cancel Task Deletion

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Delete button on an existing task.
3. Click Cancel in the confirmation message.

**Expected Result:**
The deletion operation should be canceled, and the task should remain in the task list.

**Actual Result:**
The task remained in the task list after canceling the deletion.

**Status:** Passed

---

### TC-DELETE-003: Verify Deleted Task Does Not Reappear After Page Refresh

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Create a task named "Refresh Delete Test".
3. Click the Delete button.
4. Confirm the deletion.
5. Refresh the browser page.
6. Navigate to My Tasks and check whether the deleted task appears.

**Expected Result:**
The deleted task should not reappear after refreshing the page.

**Actual Result:**
The deleted task did not reappear after refreshing the page.

**Status:** Passed

---
**Test Case ID:** TC-EDIT-004

**Test Scenario:** Verify the system prevents users from saving a task with an empty title.

**Preconditions:**
- User has access to TeamFlow.
- At least one task exists.

**Test Steps:**
1. Navigate to My Tasks.
2. Click the Edit button on an existing task.
3. Clear the task title field.
4. Click Save.

**Expected Result:**
The system should prevent the task from being saved and display a validation message indicating that the title is required.

**Actual Result:** The system displayed a validation message: "Please fill the field" and prevented the user from saving the task with an empty title.

**Status:** passed

### TC-EDIT-005: Verify User Cannot Save a Task with Spaces Only

**Actual Result:**
The system accepted spaces as a task title and allowed the user to save the task.

**Status:** Failed

**Bug ID:** BUG-EDIT-001

**Bug Title:** System accepts spaces-only task titles.

**Severity:** Medium

**Expected Behavior:**
The system should reject spaces-only input and display a validation message.

## Test Execution Summary

| Test Area | Total | Passed | Failed |
|---|---:|---:|---:|
| Edit Task | 5 | 4 | 1 |
| Delete Task | 3 | 3 | 0 |
| **Total** | **8** | **7** | **1** |

**Overall Test Execution Status:** Failed

**Summary:**
A total of 8 manual test cases were executed. 7 test cases passed and 1 test case failed.

One defect was identified in the Edit Task functionality: the system accepts spaces-only input as a valid task title.

**Bug ID:** BUG-EDIT-001
