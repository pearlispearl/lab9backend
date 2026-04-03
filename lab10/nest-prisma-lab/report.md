# Room API Performance Report

## 1. Performance WITHOUT Caching

![Without cache](no_cache.png)

Observation:
- Average latency ≈ 18.88 ms
- Avg throughput ≈ 5143 req/sec
- Higher latency at high percentile

Without caching, every request queries the database,
so response time is slower.

---

## 2. Performance WITH Caching

![With cache](cache.png)

Observation:
- Average latency ≈ 14.81 ms
- Avg throughput ≈ 6492 req/sec
- Faster response for most requests

Caching improves performance because
responses are stored in memory instead of querying database.

---

## 3. Response Time Improvement

With caching:
- Lower average latency
- Lower 97.5% latency
- Higher requests/sec

This shows caching improves speed and scalability.

---

## 4. Rate Limiting Test

![Rate limit](rate_limit.png)

Result:
- Limit = 10 requests/min
- Sent = 15 requests
- All responses = 1-10 are 200 OK , then 11-15 is too many requests 429
Rate limiting works correctly 

---

## 5. Endpoint That Benefited Most From Caching

Endpoint tested:
- `/rooms`

Reason:
- It is a GET endpoint
- Data is read frequently
- Data does not change often

Caching helps because database queries are avoided.