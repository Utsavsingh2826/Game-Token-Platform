const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy MockUSDT for testing
  const MockUSDT = await ethers.getContractFactory("MockUSDT");
  const mockUSDT = await MockUSDT.deploy();
  await mockUSDT.deployTransaction.wait();
  console.log("MockUSDT deployed to:", mockUSDT.address);

  // Deploy GameToken
  const GameToken = await ethers.getContractFactory("GameToken");
  const gameToken = await GameToken.deploy();
  await gameToken.deployTransaction.wait();
  console.log("GameToken deployed to:", gameToken.address);

  // Deploy TokenStore with conversion rate of 1:1 (1e18 means 1 USDT -> 1 GT)
  const gtPerUsdt = ethers.utils.parseEther("1");
  const TokenStore = await ethers.getContractFactory("TokenStore");
  const tokenStore = await TokenStore.deploy(mockUSDT.address, gameToken.address, gtPerUsdt);
  await tokenStore.deployTransaction.wait();
  console.log("TokenStore deployed to:", tokenStore.address);

  // Set TokenStore in GameToken
  await gameToken.setTokenStore(tokenStore.address);
  console.log("TokenStore set in GameToken");

  // Deploy PlayGame
  const PlayGame = await ethers.getContractFactory("PlayGame");
  const playGame = await PlayGame.deploy(gameToken.address);
  await playGame.deployTransaction.wait();
  console.log("PlayGame deployed to:", playGame.address);

  // For testing: Approve TokenStore to spend USDT
  const approvalAmount = ethers.utils.parseUnits("1000", 6); // 1000 USDT
  await mockUSDT.approve(tokenStore.address, approvalAmount);
  console.log("Approved TokenStore to spend USDT");

  console.log("Deployment complete!");
  
  // Return contract addresses for easy reference
  return {
    usdt: mockUSDT.address,
    gameToken: gameToken.address,
    tokenStore: tokenStore.address,
    playGame: playGame.address
  };
}

main()
  .then((addresses) => {
    console.log("Contract addresses:", addresses);
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
