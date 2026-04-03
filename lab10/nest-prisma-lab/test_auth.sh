#!/bin/bash

BASE_URL="http://localhost:3000"

echo " JWT Authentication Test Script"

#Test 1: Register
# echo ""
# echo "1. Registering user"
# REGISTER=$(curl -s -X POST "$BASE_URL/auth/register" \
#   -H "Content-Type: application/json" \
#   -d '{"username": "adminuser", "password": "SecurePass123!"}')
# echo "Response: $REGISTER"

# REGISTER=$(curl -s -X POST "$BASE_URL/auth/register" \
#   -H "Content-Type: application/json" \
#   -d '{"username": "user", "password": "SecurePass123!"}')
# echo "Response: $REGISTER"

# echo "2. Logging in"
LOGIN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "adminuser", "password": "SecurePass123!"}')
echo "Response: $LOGIN"

# #Test 2: Login 
# echo ""
# echo "2. Logging in"
# LOGIN=$(curl -s -X POST "$BASE_URL/auth/login" \
#   -H "Content-Type: application/json" \
#   -d '{"username": "test@example.com", "password": "SecurePass123!"}')
# echo "Response: $LOGIN"

# Extract token
# TOKEN=$(echo $LOGIN | python3 -c "import sys,json; print(json.load(sys.stdin)['access_token'])")
# echo "Token: $TOKEN"

# #Test 3: No token (fail 401) 
# echo ""
# echo "3. Accessing protected endpoint WITHOUT token (expect 401)"
# # curl -s -X GET "$BASE_URL/rooms/1" | echo "Response: $(cat)"
# NO_TOKEN=$(curl -s -X GET "$BASE_URL/rooms/1")
# echo "Response: $NO_TOKEN"

# #Test 4: Invalid token (fail 401) 
# echo ""
# echo "4. Accessing protected endpoint with INVALID token (expect 401)"
# # curl -s -X GET "$BASE_URL/rooms/1" \
# #   -H "Authorization: Bearer invalidtoken123" | echo "Response: $(cat)"
# BAD_TOKEN=$(curl -s -X GET "$BASE_URL/rooms/1" \
#   -H "Authorization: Bearer invalidtoken123")
# echo "Response: $BAD_TOKEN"

# #Test 5: Create room with valid token
# echo ""
# echo "5. Creating room WITH valid token (expect 201)"
# # curl -s -X POST "$BASE_URL/rooms" \
# #   -H "Content-Type: application/json" \
# #   -H "Authorization: Bearer $TOKEN" \
# #   -d '{"name": "Conference Room A", "capacity": 10,"price_per_night": 2500.00, "location": "Floor 2"}'
# CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/rooms" \
#   -H "Content-Type: application/json" \
#   -H "Authorization: Bearer $TOKEN" \
#   -d '{"name": "Conference Room A", "capacity": 10, "price_per_night": 2500.00}')
# echo "Response: $CREATE_RESPONSE"

# # Extract created room ID dynamically
# ROOM_ID=$(echo $CREATE_RESPONSE | python3 -c "import sys,json; print(json.load(sys.stdin)['id'])")
# echo "Created Room ID: $ROOM_ID"

# #Test 6: Get room with valid token
# echo ""
# echo "6. Getting room WITH valid token (expect 200)"
# # curl -s -X GET "$BASE_URL/rooms/8" \
# #   -H "Authorization: Bearer $TOKEN"
# GET_RESPONSE=$(curl -s -X GET "$BASE_URL/rooms/$ROOM_ID" \
#   -H "Authorization: Bearer $TOKEN")
# echo "Response: $GET_RESPONSE"

# #Test 7: Update
# echo ""
# echo "7. Update room"
# # curl -X PATCH http://localhost:3000/rooms/8 \
# #   -H "Authorization: Bearer $TOKEN" \
# #   -H "Content-Type: application/json" \
# #   -d '{"name": "Updated Room", "capacity": 5}'
# UPDATE_RESPONSE=$(curl -s -X PATCH "$BASE_URL/rooms/$ROOM_ID" \
#   -H "Content-Type: application/json" \
#   -H "Authorization: Bearer $TOKEN" \
#   -d '{"name": "Updated Conference Room", "capacity": 15}')
# echo "Response: $UPDATE_RESPONSE"

# #Test 8: Delete
# echo ""
# echo "8. Delete room"
# # curl -X DELETE http://localhost:3000/rooms/8 \
# #   -H "Authorization: Bearer $TOKEN"
# DELETE_RESPONSE=$(curl -s -X DELETE "$BASE_URL/rooms/$ROOM_ID" \
#   -H "Authorization: Bearer $TOKEN")
# echo "Response: $DELETE_RESPONSE"

# echo ""
# echo " Tests Complete"