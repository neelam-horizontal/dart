      Param(
      [Parameter(Mandatory=$true)]
      [string] $Url
      )
      #Force TLS 1.2 for now since it doesn't seem to be used by default
      [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
      $_Retries = 100
      $_Timeout = 10000
      $_RetrySeconds = 30
      #Start count at 1 for output purposes
      $_Count = 1 
      $_StatusCode = 0
      $_ErrorResponseContent = ""
      while($_Count -le $_Retries) {
        if ($_Count -gt 1) {
            Write-Host "Waiting for $_RetrySeconds seconds..."
            Start-Sleep -s $_RetrySeconds
            Write-Host "" #new line
        }
          
          try {
              Write-Host "Create web request to $Url (Attempt $_Count / $_Retries; Timeout: $_Timeout ms)"
            #   Using System.Net.Http.HttpClient instead of System.Net.WebRequest to support following 308 redirects.
                Add-Type -AssemblyName System.Net.Http

              $_Client = [System.Net.Http.HttpClient]::new()
              $_Client.Timeout = [TimeSpan]::FromMilliseconds($_Timeout)
              $_Response = $_Client.GetAsync($Url).GetAwaiter().GetResult();
            #   $_Request = [System.Net.WebRequest]::Create($Url)
            #   $_Request.Timeout = $_Timeout
              
            #   $_Response = $_Request.GetResponse()
              #Need to convert the enum code into an int
              $_StatusCode = [int]($_Response.StatusCode)
            #   $_Response.Close()
              $_Response.Dispose();
          }
          catch [System.Net.Http.HttpRequestException] {
            #Need to convert the enum code into an int
            $_StatusCode = [int]($_.Exception.StatusCode)
            $_ErrorResponseContent = $_.Exception.Message
          }
        #   catch [System.Net.WebException] {
        #       #$_.Exception.Response | Get-Member | Out-Host
        #       $_ExceptionReponse = $_.Exception.Response
        #       #Need to convert the enum code into an int
        #       $_StatusCode = [int]($_ExceptionReponse.StatusCode)
        #       $_ErrorResponseContent = $_ExceptionReponse.Message
        #       #Try to get response content
        #       [System.IO.StreamReader]$_Reader
        #       $_ErrorResponseContent = ""
        #       try {
        #           $_Reader = New-Object -TypeName System.IO.StreamReader -ArgumentList $_ExceptionReponse.GetResponseStream()
        #           $_FailedResponseContent = $_Reader.ReadToEnd();
        #           $_ErrorResponseContent = $_FailedResponseContent
        #           $_Reader.Close()
        #           $_Reader.Dispose()
        #       }
        #       catch {
        #           #Only update the response content if the string is still empty
        #           if([string]::IsNullOrEmpty($_ErrorResponseContent)) {
        #               $_ErrorResponseContent = "Not Available"
        #           }
        #       }
        #   }
          catch {
              throw; #$_StatusCode = [int]$_Response.StatusCode
          }
          Write-Host "Server returned HTTP code $_StatusCode."
          switch ($_StatusCode) {
              ## Success code!
              200 {
                  Write-Host "Success!" -ForegroundColor Green 
                  $_Count = $_Retries #Setting these equal will break the loop
      break
               }
              
              ## Failure special cases
              -1 { Write-Host "Server did not respond or is not reachable..."
      break }
              
              500 { 
                  Write-Host "::::::::::::::::::::::Response Content::::::::::::::::::::::"
                  Write-Host "$_ErrorResponseContent"
      break
              }
              default {break }
          }
          $_Count++
      
      }
      if(!($_StatusCode -eq 200)) {
          Write-Error "Web request to $Url did not return a successful HTTP code within $_Retries tries."
      }