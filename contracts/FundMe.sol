// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FundMe {
    mapping(address => uint256) private userBalance;
    address[] private userAddress;
    uint256 immutable MIN_DIPOSITE;
    address immutable ADMIN_ADDRESS;
    bool public isPused;

    constructor(uint256 _min_diposite) {
        MIN_DIPOSITE = _min_diposite;
        ADMIN_ADDRESS = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == ADMIN_ADDRESS, "You are not admin!");
        _;
    }

    modifier pused() {
        require(isPused, "Contract pused!");
        _;
    }

    function pusedConract() public onlyOwner {
        if (isPused) {
            isPused = false;
        } else {
            isPused = true;
        }
    }

    function diposite() public payable pused {
        require(msg.value > MIN_DIPOSITE, "Amount is low!");

        userBalance[msg.sender] = userBalance[msg.sender] + msg.value;
        userAddress.push(msg.sender);
    }

    function withdraw() public pused {
        uint256 balance = userBalance[msg.sender];
        require(balance > 0, "Your don't have any fund!");
        (bool isSent, ) = payable(msg.sender).call{value: balance}("");
        if (isSent) {
            userBalance[msg.sender] = 0;
        }
        require(isSent, "Something wrong!");
    }

    function checkBalance() public view returns (uint256) {
        return userBalance[msg.sender];
    }

    function emargencyWithdraw() public onlyOwner {
        require(address(this).balance > 0, "Contract has no fund!");
        (bool isSent, ) = payable(msg.sender).call{
            value: address(this).balance
        }("");
        if (isSent) {
            for (uint256 index = 0; index < userAddress.length; index++) {
                userBalance[userAddress[index]] = 0;
            }
        }
        require(isSent, "Something wrong!");
    }
}
