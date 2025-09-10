import { ethers, run, network } from "hardhat";

async function main() {
    const factory = await ethers.getContractFactory("FundMe")
    console.log("Deploying...")
    const contract = await factory.deploy();
    await contract.deployed();
    console.log("Successfuly deployed: " + contract.address)

    if (network.config.chainId === 11155111 && process.env.ETHERSCAN_API_KEY) {
        await contract.deployTransaction.wait(6);
        await verify(contract.address, [])
    }
}

async function verify(contractAddress : string, args: any[]) {
    console.log("Verifying contract...")
    try {
        await run("verify:verify", { address: contractAddress, constructorArguments: args })
    } catch (e) {
        console.log(e)
    }

}

main()
    .then(() => process.exit())
    .catch(error => {
        console.log(error)
        process.exit(1)
    });