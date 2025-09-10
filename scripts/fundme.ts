import {ethers} from "hardhat"

async function main() {
    const fundMeFactory = await ethers.getContractFactory("FundMe");
    const fundMeContract = await fundMeFactory.deploy();
    await fundMeContract.deployed();

    console.log("Successfully deployed!")
}

main()
.then(()=> process.exit())
.catch((error)=>{ console.log(error); process.exit(1)})