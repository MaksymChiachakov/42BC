// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract OnchainGuestbook {
    event Posted(
        address indexed who,
        string message,
        uint256 timestamp
    );

    function post(string calldata message) external {
        emit Posted(msg.sender, message, block.timestamp);
    }
}
