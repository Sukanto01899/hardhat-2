const { ethers } = require("hardhat")
const { expect, assert } = require("chai")

describe("SimpleStorage", function () {
    let factory, contract;

    // first deploy contract
    beforeEach(async function () {
        factory = await ethers.getContractFactory("SimpleStorage");
        contract = await factory.deploy()
    })

    // Run test for myNum initial value 0
    it("Start with number init value 0", async function () {
        const currentValue = await contract.getNum();
        const expectedValue = "0";
        assert.equal(currentValue.toString(), expectedValue)
        // expect(currentValue.toString()).to.equal(expectedValue)
    })

    // Store funtion testing
    it("Store function value check", async function () {
        const expectedValue = "7"
        const tx = await contract.store("7")
        await tx.wait(1)

        const currentValue = contract.getNum();
        assert(currentValue.toString(), expectedValue)
    })
})

// Run test commnad : yarn hardhat test
// Run specific test: yarn hardhat test -grep <key from description>