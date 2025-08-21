const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFTMint", function () {
  it("Should mint an NFT", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const NFTMint = await ethers.getContractFactory("NFTMint");
    const nft = await NFTMint.deploy();
    await nft.waitForDeployment();

    const tx = await nft.mintNFT(addr1.address, "https://example.com/metadata/1.json");
    await tx.wait();

    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });
});
