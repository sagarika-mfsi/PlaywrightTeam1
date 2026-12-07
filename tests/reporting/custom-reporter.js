class CustomReporter {
    passed = 0;
    failed = 0;
    skipped = 0;
    onBegin(config, suite) {
        console.log("----- Execution Started----- ");
    }

    onTestEnd(test, result) {

        console.log(
            test.title + " : " + result.status
        );
        if (result.status === 'passed') {
            this.passed++;
        }

        else if (result.status === 'failed') {
            this.failed++;
        }

        else if (result.status === 'skipped') {
            this.skipped++;
        }
    }

    onEnd(result) {
        console.log("----- Execution Completed----- ");
        console.log("----- TEST SUMMARY -----");

        console.log("Passed:", this.passed);
        console.log("Failed:", this.failed);
        console.log("Skipped:", this.skipped);

        console.log(
            "Total:",
            this.passed + this.failed + this.skipped
        );
    }

}

module.exports = CustomReporter;