import { ethers }  from "hardhat"
import { expect, assert } from "chai"
import {FundMe, SimpleStorage} from "../typechain"
import {FundMe__factory, SimpleStorage__factory} from "../typechain/factories"

describe("SimpleStorage", function () {
    let factory: SimpleStorage__factory, contract : SimpleStorage;

    // first deploy contract
    beforeEach(async function () {
        factory = (await ethers.getContractFactory("SimpleStorage")) as SimpleStorage__factory;
        contract = (await factory.deploy()) as SimpleStorage;
    })

    // Run test for myNum initial value 0
    it("Start with number init value 0", async function () {
        const currentValue = await contract.getNum();
        const expectedValue = "0";
        assert.equal(currentValue.toString(), expectedValue)
        // expect(currentValue.toString()).to.equal(expectedValue)
    })

    //Store funtion testing
    it("Store function value check", async function () {
        const expectedValue = "7"
        const tx = await contract.store("7")
        await tx.wait(1)

        const currentValue = contract.getNum();
        assert(currentValue.toString(), expectedValue)
    })

    it("addMan function test", async function () {
        const expectedValue = "18";
        const tx = await contract.addMan("18", "Sukanto")
        await tx.wait(1);

        const getAge = await contract.getMan("Sukanto")
        assert(getAge.toString(), expectedValue)
    })
})

describe("FundMe", function(){
    let fundMeFactory : FundMe__factory, fundMeContract : FundMe;

    beforeEach(async function() {
        fundMeFactory =( await ethers.getContractFactory("FundMe")) as FundMe__factory;
        fundMeContract = (await fundMeFactory.deploy("0.001")) as FundMe;
    })

    it("Test diposite function", async function(){
        const tx = fundMeContract.diposite()
    })
})

// Run test commnad : yarn hardhat test
// Run specific test: yarn hardhat test -grep <key from description>