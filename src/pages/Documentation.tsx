import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Code, 
  Monitor, 
  Users, 
  Blocks, 
  FileText, 
  Settings, 
  ExternalLink,
  Copy,
  CheckCircle,
  AlertCircle,
  Zap,
  Shield,
  Globe,
  Terminal,
  ArrowLeft,
  Home
} from "lucide-react";

const Documentation = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({ children, id }: { children: string; id: string }) => (
    <div className="relative group">
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
        <code>{children}</code>
      </pre>
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => copyToClipboard(children, id)}
      >
        {copiedCode === id ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-20">
      {/* Back to Home Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Link to="/">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Home
          </Button>
        </Link>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <nav className="space-y-2">
                <a href="#overview" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Overview
                </a>
                <a href="#getting-started" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Getting Started
                </a>
                <a href="#dashboard" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Dashboard
                </a>
                <a href="#accounts" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Accounts
                </a>
                <a href="#blocks" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Blocks
                </a>
                <a href="#transactions" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Transactions
                </a>
                <a href="#contracts" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Contracts
                </a>
                <a href="#tools" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Tools
                </a>
                <a href="#troubleshooting" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                  Troubleshooting
                </a>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Overview Section */}
            <section id="overview">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">AnvilX Dashboard</h2>
                </div>
                
                <p className="text-lg text-gray-600 mb-6">
                  <strong>Foundry Anvil Node Monitor</strong> - A real-time dashboard for monitoring and managing your local Ethereum development node.
                </p>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">What is AnvilX?</h3>
                  <p className="text-blue-800 mb-4">
                    AnvilX Dashboard is a comprehensive monitoring tool for Foundry Anvil nodes. It provides real-time insights into your local blockchain development environment, allowing you to:
                  </p>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span><strong>Monitor node status</strong> and network health</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span><strong>Track blocks</strong> and transactions in real-time</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span><strong>Manage accounts</strong> and view balances</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span><strong>Interact with contracts</strong> and deploy new ones</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span><strong>Debug transactions</strong> and analyze gas usage</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Getting Started Section */}
            <section id="getting-started">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Getting Started</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Shield className="w-5 h-5 text-blue-600" />
                        <span>Prerequisites</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span><strong>Foundry Anvil</strong> running locally</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Default: <code className="bg-gray-100 px-1 rounded">http://localhost:8545</code></span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span><strong>AnvilX Dashboard</strong> (web or desktop)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Terminal className="w-5 h-5 text-purple-600" />
                        <span>Quick Setup</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium mb-1">1. Start Anvil:</p>
                          <CodeBlock id="anvil-start">anvil</CodeBlock>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">2. Open Dashboard:</p>
                          <p className="text-xs text-gray-600">Web: <code className="bg-gray-100 px-1 rounded">http://localhost:8080</code></p>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">3. Connect to Anvil:</p>
                          <p className="text-xs text-gray-600">Click "Connect" → Enter RPC URL → Connect</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Dashboard Overview */}
            <section id="dashboard">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-purple-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Dashboard Overview</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Main Dashboard</h3>
                    <p className="text-gray-600 mb-4">The main dashboard shows real-time metrics:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">Current Block</div>
                        <div className="text-sm text-gray-600">Latest block number</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">Chain ID</div>
                        <div className="text-sm text-gray-600">Network identifier (31337)</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">Accounts</div>
                        <div className="text-sm text-gray-600">Available accounts</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">Gas Price</div>
                        <div className="text-sm text-gray-600">Current gas price (Gwei)</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Recent Blocks Table</h4>
                    <p className="text-gray-600 mb-3">Shows the latest 10 blocks with:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Block number and hash</li>
                      <li>• Timestamp</li>
                      <li>• Transaction count</li>
                      <li>• Gas used/limit</li>
                      <li>• Block size</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Accounts Section */}
            <section id="accounts">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Accounts Page</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Account Management</h3>
                    <p className="text-gray-600 mb-4">Manage your Anvil accounts with these features:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Account List</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm">
                            <li>• View all available accounts</li>
                            <li>• See account addresses and balances</li>
                            <li>• Copy addresses to clipboard</li>
                            <li>• View/hide private keys</li>
                          </ul>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Account Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm">
                            <li>• <strong>Copy Address:</strong> Click copy icon</li>
                            <li>• <strong>View Private Key:</strong> Click eye icon</li>
                            <li>• <strong>View Balance:</strong> See ETH balance</li>
                            <li>• <strong>Account Details:</strong> Full account info</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Blocks Section */}
            <section id="blocks">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Blocks className="w-6 h-6 text-yellow-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Blocks Page</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Block Explorer</h3>
                    <p className="text-gray-600 mb-4">Explore blockchain data with these capabilities:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Block Navigation</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Browse blocks by number</li>
                          <li>• View block details (hash, timestamp)</li>
                          <li>• See all transactions in a block</li>
                          <li>• Navigate between blocks</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Block Information</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Block number and hash</li>
                          <li>• Timestamp and miner address</li>
                          <li>• Gas used vs gas limit</li>
                          <li>• Transaction count and block size</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Transactions Section */}
            <section id="transactions">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-red-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Transactions Page</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Transaction Monitoring</h3>
                    <p className="text-gray-600 mb-4">Monitor transaction activity in real-time:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Transaction Feed</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Real-time transaction updates</li>
                          <li>• Transaction status tracking</li>
                          <li>• Gas usage and cost analysis</li>
                          <li>• From/to address information</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Transaction Details</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Transaction hash and block number</li>
                          <li>• Timestamp and gas information</li>
                          <li>• Transaction value and status</li>
                          <li>• Transaction type classification</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contracts Section */}
            <section id="contracts">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Code className="w-6 h-6 text-teal-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Contracts Page</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Contract Interaction</h3>
                    <p className="text-gray-600 mb-4">Interact with smart contracts using these tools:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Contract Management</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Deploy new contracts</li>
                          <li>• Interact with existing contracts</li>
                          <li>• View contract ABI</li>
                          <li>• Call contract functions</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Contract Actions</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• <strong>Deploy:</strong> Upload and deploy bytecode</li>
                          <li>• <strong>Read:</strong> Call view/pure functions</li>
                          <li>• <strong>Write:</strong> Send state-changing transactions</li>
                          <li>• <strong>Events:</strong> Monitor contract events</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Tools Section */}
            <section id="tools">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Settings className="w-6 h-6 text-gray-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Tools Page</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Developer Utilities</h3>
                    <p className="text-gray-600 mb-4">Access powerful development tools:</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Network Tools</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Switch between networks</li>
                          <li>• View network information</li>
                          <li>• Test RPC endpoints</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Development Tools</h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          <li>• Gas price calculator</li>
                          <li>• Address validator</li>
                          <li>• Transaction decoder</li>
                          <li>• Block explorer links</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Zap className="w-5 h-5 text-yellow-500" />
                        <span>Real-time Monitoring</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Live updates as blocks are mined</li>
                        <li>• Connection status indicators</li>
                        <li>• Clear error handling</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="w-5 h-5 text-blue-500" />
                        <span>Account Management</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• View all Anvil accounts</li>
                        <li>• Real-time balance tracking</li>
                        <li>• Private key access</li>
                        <li>• Easy address copying</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="w-5 h-5 text-green-500" />
                        <span>Transaction Tracking</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Real-time transaction feed</li>
                        <li>• Status monitoring</li>
                        <li>• Gas analysis</li>
                        <li>• Detailed transaction data</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Troubleshooting Section */}
            <section id="troubleshooting">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Troubleshooting</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Common Issues</h3>
                    
                    <div className="space-y-4">
                      <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                        <h4 className="font-semibold text-yellow-800 mb-2">Cannot connect to Anvil</h4>
                        <p className="text-sm text-yellow-700 mb-2">Ensure Anvil is running on <code className="bg-yellow-100 px-1 rounded">http://localhost:8545</code></p>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Check if port 8545 is available</li>
                          <li>• Try restarting Anvil</li>
                          <li>• Verify RPC URL is correct</li>
                        </ul>
                      </div>

                      <div className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-800 mb-2">Dashboard not showing new blocks</h4>
                        <p className="text-sm text-blue-700 mb-2">Check if Anvil is actively mining blocks</p>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Try refreshing the page</li>
                          <li>• Verify connection status</li>
                          <li>• Check browser console for errors</li>
                        </ul>
                      </div>

                      <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                        <h4 className="font-semibold text-green-800 mb-2">Accounts not showing</h4>
                        <p className="text-sm text-green-700 mb-2">Ensure Anvil is running with accounts</p>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Check if accounts have been created</li>
                          <li>• Try reconnecting to node</li>
                          <li>• Verify Anvil configuration</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* System Requirements */}
            <section>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">System Requirements</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Terminal className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Anvil</h3>
                    <p className="text-sm text-gray-600">Foundry Anvil running locally</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Globe className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Browser</h3>
                    <p className="text-sm text-gray-600">Modern browser (Chrome, Firefox, Safari, Edge)</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Settings className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Network</h3>
                    <p className="text-sm text-gray-600">Local network access to Anvil RPC</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
              <h2 className="text-2xl font-bold mb-2">AnvilX Dashboard</h2>
              <p className="text-blue-100 mb-4">Making Ethereum development easier, one block at a time.</p>
              <div className="flex justify-center space-x-4">
                <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
                <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Documentation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
