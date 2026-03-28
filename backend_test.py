import requests
import sys
from datetime import datetime

class VibeMeterAPITester:
    def __init__(self, base_url="https://code-vibe-score.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, params=None, timeout=30):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else f"{self.api_url}/"
        
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, params=params, timeout=timeout)
            else:
                print(f"❌ Unsupported method: {method}")
                return False, {}

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text[:200]}...")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test GET /api/ endpoint"""
        success, response = self.run_test(
            "Root API endpoint",
            "GET",
            "",
            200
        )
        if success and isinstance(response, dict) and response.get('message') == 'VibeMeter API':
            print("✅ Root endpoint returns correct message")
            return True
        else:
            print(f"❌ Root endpoint response incorrect: {response}")
            return False

    def test_rate_limit_endpoint(self):
        """Test GET /api/rate-limit endpoint"""
        success, response = self.run_test(
            "Rate limit endpoint",
            "GET",
            "rate-limit",
            200
        )
        if success and isinstance(response, dict):
            required_fields = ['remaining', 'limit', 'reset']
            if all(field in response for field in required_fields):
                print(f"✅ Rate limit info: {response['remaining']}/{response['limit']} remaining")
                return True
            else:
                print(f"❌ Missing required fields in rate limit response: {response}")
                return False
        return False

    def test_analyze_endpoint_cached(self):
        """Test GET /api/analyze with cached repo (sagaraggarwal86/JAAR-jmeter-plugin)"""
        success, response = self.run_test(
            "Analyze endpoint (cached repo)",
            "GET",
            "analyze",
            200,
            params={"repo_url": "https://github.com/sagaraggarwal86/JAAR-jmeter-plugin"},
            timeout=90
        )
        
        if success and isinstance(response, dict):
            required_fields = ['owner', 'repo', 'repo_info', 'signals', 'total_score', 'band', 'band_color']
            missing_fields = [field for field in required_fields if field not in response]
            
            if not missing_fields:
                print(f"✅ Analysis complete - Score: {response['total_score']}, Band: {response['band']}")
                print(f"✅ Signals analyzed: {len(response.get('signals', []))}")
                
                # Verify expected score for sagaraggarwal86/JAAR-jmeter-plugin (should be 60)
                if response['total_score'] == 60:
                    print(f"✅ Score matches expected value: {response['total_score']}")
                else:
                    print(f"⚠️  Score doesn't match expected: {response['total_score']} (expected 60)")
                
                # Verify expected band for score 60 (should be 'Moderately Vibe Coded')
                if response['band'] == 'Moderately Vibe Coded':
                    print(f"✅ Band matches expected: {response['band']}")
                else:
                    print(f"⚠️  Band doesn't match expected: {response['band']} (expected 'Moderately Vibe Coded')")
                
                return True
            else:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
        return False

    def test_analyze_endpoint_invalid_repo(self):
        """Test GET /api/analyze with invalid repo URL"""
        success, response = self.run_test(
            "Analyze endpoint (invalid repo)",
            "GET",
            "analyze",
            400,
            params={"repo_url": "invalid-url"},
            timeout=30
        )
        
        if success:
            print("✅ Correctly rejected invalid repo URL")
            return True
        return False

def main():
    # Setup
    tester = VibeMeterAPITester()
    
    print("🚀 Starting VibeMeter API Tests")
    print(f"Testing against: {tester.base_url}")
    
    # Run tests
    tests = [
        tester.test_root_endpoint,
        tester.test_rate_limit_endpoint,
        tester.test_analyze_endpoint_cached,
        tester.test_analyze_endpoint_invalid_repo,
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test {test.__name__} failed with exception: {e}")
    
    # Print results
    print(f"\n📊 Backend API Tests Summary:")
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"Success rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())