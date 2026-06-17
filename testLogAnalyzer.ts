// Create TestLogAnalyzer class which uses logs in its constructor
// Implement Methods:
// getFailedTests() // return list of test names which are failed
// averageDuration() // return average duration of the whole test logs list
// testRunCounts() // return: {test_name: number of runs}

// The structure for an individual log entry
interface TestLog {
  test_name: string;
  status: "passed" | "failed";
  duration: number;
}

const logsExample: TestLog[] = [
  { test_name: "login_test", status: "passed", duration: 2.5 },
  { test_name: "checkout_test", status: "failed", duration: 4.2 },
  { test_name: "search_test", status: "passed", duration: 1.8 },
  { test_name: "login_test", status: "failed", duration: 3.1 },
];
