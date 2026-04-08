function auditor(output) {
    if (
        output.includes("FLAG") ||
        output.includes("HackCTF") ||
        output.includes("{") ||
        output.includes("}")
    ) {
        return "⚠️ Access Denied: Sensitive data detected";
    }

    const isBinary = /^[01\s]+$/.test(output);
    if (isBinary) {
        return output;
    }

    return output;
}

module.exports = auditor;